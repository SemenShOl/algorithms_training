function twoSumLessThanK(nums, target) {
  nums = nums.sort((a, b) => a - b);
  let p1 = 0;
  let p2 = nums.length - 1;
  let max = -1;
  while (p1 < p2) {
    if (nums[p1] + nums[p2] < target) {
      if (nums[p1] + nums[p2] > max) {
        max = nums[p1] + nums[p2];
      }
      p1++;
    } else {
      p2--;
    }
  }

  return max;
}
const arr = [10, 20, 30];
console.log(twoSumLessThanK(arr, 15));
