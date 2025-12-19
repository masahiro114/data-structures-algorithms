// Two Pointer Technique to find if there exists a pair with a given sum in a sorted array
function hasPairWithSum(nums, target) {
    let left = 0;
    let right = nums.length - 1;

    // Ensure the array is sorted. O(n log n)
    nums.sort((a, b) => a - b); 

    // Loop until the two pointers meet. O(n)
    while (left < right){
        const currentSum = nums[left] + nums[right];
        console.log(`Left: ${nums[left]}, Right: ${nums[right]}, Current Sum: ${currentSum}`);
        if (currentSum === target) {
            return true;
        } else if (currentSum < target) {
            left++;
        } else {
            right--;
        }
    }
    return false;
}

console.log("Result:", hasPairWithSum([1, 2, 4, 7, 11, 15], 15));
console.log("Result:", hasPairWithSum([1, 2, 3, 9], 8));
console.log("Result:", hasPairWithSum([1, 2, 2, 3, 4], 4));
console.log("Result:", hasPairWithSum([5, 10], 15));


function hasPairWithSumSet(nums, target) {
  const seen = new Set();

  // Loop through each number in the array O(n)
  for (const x of nums) {
    const need = target - x;
    console.log(`x: ${x}, need: ${need}, seen: [${[...seen].join(", ")}]`);

    if (seen.has(need)) {
      return true;
    }
    seen.add(x);
  }

  return false;
}

// Tests (unsorted OK)
console.log("Result:", hasPairWithSumSet([3, 1, 4, 2], 5)); // true (3+2 or 1+4)
console.log("Result:", hasPairWithSumSet([10, 7, 2, 8], 3)); // false
console.log("Result:", hasPairWithSumSet([5, 5], 10)); // true