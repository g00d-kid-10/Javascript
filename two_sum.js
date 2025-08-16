var twoSum = function(nums, target) {
    const table = new Map()

    for(let i=0; i<nums.length; i++) {
        table.set(nums[i], i)
    }

    for(let i=0; i<nums.length; i++) {
        let temp = table.get(target - nums[i])
        if(temp==undefined && i!=temp) {
            break;
        } else {
            return nums[temp];
        }
    }
};

console.log(twoSum([2,7,11,15], 9))