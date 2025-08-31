// Input: nums = [8,1,2,2,3]
// Output: [4,0,1,1,3]
var findNum = function (nums = [8, 1, 2, 2, 3]) {
  var newArr = [];
  for (let i = 0; i < nums.length; i++) {
    var x = 0;
    for (let j = 0; j < nums.length; j++) {
      if (nums[j] < nums[i]) x++;
    }
    newArr[i] = x;
  }
  return newArr;
};

console.log(findNum());
