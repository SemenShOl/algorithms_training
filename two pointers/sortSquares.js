function sortSquares(nums) {
  let left = 0;
  let right = nums.length - 1;
  const result = [];
  while (left <= right) {
    const leftSq = nums[left] * nums[left];
    const rightSq = nums[right] * nums[right];
    if (leftSq <= rightSq) {
      result.push(rightSq);
      right--;
    } else {
      result.push(leftSq);
      left++;
    }
  }
  return result.reverse();
}

console.log(sortSquares([-5, -1, 0, 2]));
// [-3, -1, 2, 4]
// [-5,-4,2,3]

// [-5,-4*,2|,3] [4,]
//  [-5,-4*,2,3]| [ 4,9]
//
