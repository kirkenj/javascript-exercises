const add = function (a, b) {
  return a + b
};

const subtract = function (a, b) {
  return a - b
};

const sum = function (arr) {
  if (arr.length == 0){
    return 0
  }


  return arr.reduce((cSum, el) => cSum + el)
};

const multiply = function (arr) {
  if (arr.length == 0){
    return 0
  }

  return arr.reduce((cSum, el) => cSum * el)
};

const power = function (a, b) {
  return a ** b
};

const factorial = function (a) {
  if (a == 0 || a == 1) {
    return 1
  }

  let ret = 2;
  for (let i = 3; i <= a; i++) {
    ret *= i;
  }

  return ret
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
