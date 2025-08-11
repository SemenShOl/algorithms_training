function mergeSort(arr) {
  const n = arr.length;
  if (n === 1) return arr;

  if (n === 2) {
    return arr[0] > arr[1] ? [arr[1], arr[0]] : arr;
  }
  const left = [];
  const right = [];
  for (let i = 0; i < Math.floor(n / 2); i++) {
    left.push(arr[i]);
  }
  for (let j = Math.floor(n / 2); j < n; j++) {
    right.push(arr[j]);
  }

  const sortLeft = mergeSort(left);
  const sortRight = mergeSort(right);

  //mergeTwoSortedArrays
  const result = [];
  let p1 = 0;
  let p2 = 0;
  while (p1 + p2 < n) {
    if (p1 >= sortLeft.length) {
      result.push(sortRight[p2]);
      p2++;
    } else if (p2 >= sortRight.length) {
      result.push(sortLeft[p1]);
      p1++;
    } else if (sortLeft[p1] < sortRight[p2]) {
      result.push(sortLeft[p1]);
      p1++;
    } else {
      result.push(sortRight[p2]);
      p2++;
    }
  }
  return result;
}
