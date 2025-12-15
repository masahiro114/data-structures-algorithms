//Hash Map - Loop through the array once and calculate the problem for each element and solve it within 1 loop.

function twoSum(nums, target) {

    // Create a map to store the numbers and their indices
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const value = nums[i];
        console.log("Current Value:", value);
        // Calculate target - value and check if it is in the map.
        const targetValue = target - value;
        console.log("Current target value:", targetValue);
        if (map.has(targetValue)) {
            // If found, return the indices
            return [map.get(targetValue), i];
        }
        map.set(value, i);
    }
    return [];
}

console.log(twoSum([2, 7, 11, 15], 9)); 
// Expectation [0, 1]

console.log(twoSum([3, 2, 4], 6));
// Expectation [1, 2]

console.log(twoSum([3, 3], 6));
// Expectation [0, 1]

console.log(twoSum([1, 2, 3, 4], 10));
// Expectation []


// Contiguous Array
// duplicate exists
// frequency counter