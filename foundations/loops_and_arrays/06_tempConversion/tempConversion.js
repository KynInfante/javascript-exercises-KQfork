// const convertToCelsius = function(num) {
//   let result = (num - 32) * (5/9);
// return result.tofixed(1);
// };

// const convertToFahrenheit = function(num) {
//   let result = num *(9/5)+ 32;
// return num.tofixed(1);
// };

const convertToCelsius = function (fahrenheit) {
  return Math.round((fahrenheit - 32) * (5 / 9) * 10) / 10;
};

const convertToFahrenheit = function (celsius) {
  return Math.round(((celsius * 9) / 5 + 32) * 10) / 10;
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
