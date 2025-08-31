// O(n)
var containsNearbyDuplicate = function (nums, k) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] == nums[j]) {
                if (Math.abs(nums[i] - nums[j]) <= k) return true;
            }
        }
    }
    return false;
};


// O(n)
var containsNearbyDuplicate = function (nums, k) {
    const window = new Set();

    for (let i = 0; i < nums.length; i++) {
        if (window.has(nums[i])) return true;
        window.add(nums[i]);
        if (window.size > k) {
            window.delete(nums[i - k]);
        }
    }
    return false;
};