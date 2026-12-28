const leapYears = function(year) {
    // if (!NUmber.isInteger(year) || year < 0) return "ERROR";
    let leap0 = year % 400 === 0;
    let leap1 = year % 100 === 0;
    let leap2 = year % 4 === 0;
if (leap2 && (!leap1 || leap0)) return true;
if (leap1 = 0 || leap2 > 0) return false;
};

// Do not edit below this line
module.exports = leapYears;
