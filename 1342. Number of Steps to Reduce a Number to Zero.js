var numberOfSteps = function (num = 14) {
  var x = 0;
  while (num > 0) {
    x++;
    num = num % 2 ? num - 1 : num / 2;
  }
  return x;
};
console.log(numberOfSteps());
