var numIdenticalPairs = function (nums = [1, 2, 3]) {
  var pair = 0;
  for (var i = 0; i < nums.length; i++) {
    for (var j = i + 1; j < nums.length; j++) {
      if (nums[i] == nums[j]) pair++;
    }
  }
  return pair;
};

console.log(numIdenticalPairs());
