const { Telegraf, session } = require('telegraf');
const config = require('./config');
const { registerCommands } = require('./commands/register');
const { employeeCommands } = require('./commands/employee');
const { adminCommands } = require('./commands/admin');
const { reportsCommands } = require('./commands/reports');
const { broadcastCommands } = require('./commands/broadcast');
const { leaveCommands } = require('./commands/leave');
const { aiCommands } = require('./commands/ai');
const { authMiddleware } = require('./middleware/auth');
const { adminOnly } = require('./middleware/adminOnly');
const { setupMenu } = require('./keyboards/menu');
const { setupScheduler } = require('./utils/scheduler');
const { setupBackup } = require('./utils/backup');
const logger = require('./utils/logger');
const { ensureDirectories } = require('./utils/helper');

// बॉट इनिशियलाइज करें
const bot = new Telegraf(config.BOT_TOKEN);

// सेशन मिडलवेयर
bot.use(session());

// सभी डायरेक्ट्री बनाएं
ensureDirectories();

// ✅ START COMMAND - authMiddleware से पहले
bot.start(async (ctx) => {
    await ctx.reply(
        '👋 Welcome to Attendance Bot!\n\n' +
        'कृपया पहले रजिस्टर करें:\n' +
        '/register EMP_ID MOBILE\n\n' +
        'उदाहरण: /register 2609311 9319593565\n\n' +
        '📌 पहले से रजिस्टर हैं तो /menu दबाएं।'
    );
});

// ऑथ मिडलवेयर
bot.use(authMiddleware);

// मेन्यू सेटअप
setupMenu(bot);

// सभी कमांड्स रजिस्टर करें
registerCommands(bot);
employeeCommands(bot);
leaveCommands(bot);
aiCommands(bot);

// एडमिन कमांड्स (सिर्फ एडमिन के लिए)
adminCommands(bot, adminOnly);
reportsCommands(bot, adminOnly);
broadcastCommands(bot, adminOnly);

// शेड्यूलर सेटअप
setupScheduler(bot);

// बैकअप सेटअप
setupBackup();

// एरर हैंडलिंग
bot.catch((err, ctx) => {
    logger.error(`बॉट एरर: ${err.message}`, { 
        stack: err.stack,
        ctx: ctx.update
    });
    ctx.reply('❌ कुछ गलत हो गया। कृपया बाद में प्रयास करें।');
});

// बॉट स्टार्ट करें
bot.launch()
    .then(() => {
        logger.info('बॉट सफलतापूर्वक शुरू हुआ');
        console.log('🤖 अटेंडेंस बॉट चल रहा है...');
    })
    .catch(err => {
        logger.error('बॉट शुरू करने में विफल', err);
        process.exit(1);
    });

// ग्रेसफुल शटडाउन
process.once('SIGINT', () => {
    bot.stop('SIGINT');
    logger.info('बॉट SIGINT से बंद हुआ');
    process.exit(0);
});

process.once('SIGTERM', () => {
    bot.stop('SIGTERM');
    logger.info('बॉट SIGTERM से बंद हुआ');
    process.exit(0);
});

module.exports = { bot };