//Speed: N^2
function twoSumStupid(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        return [i, j];
      }
    }
  }
}

// Speed: N
// Memory: N
function twoSumHashSet(arr, target) {
  const map = new Map();
  for (let i = 0; i < arr.length; i++) {
    let need = target - arr[i];
    if (map.has(need)) return [map.get(need), i];
    if (!map.has(arr[i])) map.set(arr[i], i);
  }
}

//Speed: N*log(N)
//Memory N
function twoSumTwoPointers(nums, target) {
  //sort
  for (let i = 0; i < nums.length; i++) {
    nums[i] = [nums[i], i];
  }
  nums = nums.sort((a, b) => a[0] - b[0]);

  // main algorithm
  let p1 = 0;
  let p2 = nums.length - 1;
  while (p1 < p2) {
    if (nums[p1][0] + nums[p2][0] < target) {
      p1++;
    } else if (nums[p1][0] + nums[p2][0] > target) {
      p2--;
    } else {
      return [nums[p1][1], nums[p2][1]];
    }
  }
}

console.log(twoSumTwoPointers([3, 4, 11, 1, 7, 3], 11));
