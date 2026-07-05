const dotenv = require('dotenv');
dotenv.config();

module.exports = {
    BOT_TOKEN: process.env.BOT_TOKEN,
    OFFICE_LAT: parseFloat(process.env.OFFICE_LAT),
    OFFICE_LON: parseFloat(process.env.OFFICE_LON),
    OFFICE_RADIUS: parseInt(process.env.OFFICE_RADIUS),
    ADMIN_IDS: process.env.ADMIN_IDS ? process.env.ADMIN_IDS.split(',').map(id => parseInt(id.trim())) : [],
    TIMEZONE: process.env.TIMEZONE || 'Asia/Kolkata',
    PORT: process.env.PORT || 3000,
    
    LATE_TIME: '10:00',
    HALF_DAY_TIME: '12:00',
    MIN_WORKING_HOURS: 8,
    CHECKIN_REMINDER_TIME: '08:45',
    CHECKOUT_REMINDER_TIME: '18:00',
    BACKUP_TIME: '23:59',
    
    CHECKIN_START: process.env.CHECKIN_START || '08:30',
    CHECKIN_END: process.env.CHECKIN_END || '10:00',
    AUTO_CHECKOUT_TIME: process.env.AUTO_CHECKOUT_TIME || '23:59', // ✅ Add this
    
    DATA_DIR: './data',
    REPORTS_DIR: './reports',
    PHOTOS_DIR: './photos',
    BACKUPS_DIR: './backups',
    LOGS_DIR: './logs',
    
    STATUS: {
        ACTIVE: 'ACTIVE',
        INACTIVE: 'INACTIVE',
        SUSPENDED: 'SUSPENDED'
    },
    
    ATTENDANCE_STATUS: {
        PRESENT: 'Present',
        ABSENT: 'Absent',
        LATE: 'Late',
        HALF_DAY: 'Half Day',
        HOLIDAY: 'Holiday'
    }
};