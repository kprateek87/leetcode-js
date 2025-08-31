let operations = ["--X", "X++", "X++"];

var finalValueAfterOperations = function (operations) {
  let X = 0;
  for (let i = 0; i < operations.length; i++) {
    X = operations[i][1] === "+" ? X + 1 : X - 1;
  }
  return X;
};
console.log(finalValueAfterOperations());
