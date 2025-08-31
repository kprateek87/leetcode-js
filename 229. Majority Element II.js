var majorityElement = function (nums = [2, 2, 1, 3]) {
    const n = nums.length
    const numCounts = new Map();
    let arr = []
    if (nums.length <= 2 && nums[0] != nums[1]) return nums;
    for (const num of nums) {
        numCounts.set(num, (numCounts.get(num) || 0) + 1)
    }
    for (const [k, v] of numCounts) {
        if (v > n / 3) arr.push(k);
    }
    return arr;
};
console.log(majorityElement());
