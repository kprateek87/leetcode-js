var majorityElement = function (nums = [2, 2, 1, 1, 1, 2, 2]) {
    const n = nums.length
    const numCounts = new Map();
    for (const num of nums) {
        numCounts.set(num, (numCounts.get(num) || 0) + 1)
    }
    for (const [k, v] of numCounts) {
        if (v > n / 2) return k;

    }
};
console.log(majorityElement());
