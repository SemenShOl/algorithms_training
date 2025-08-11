function mergeSort(array) {
  if (array.length === 1) {
    return array;
  }
  if (array.length === 2) {
    return array[0] <= array[1] ? array : [array[1], array[0]];
  }
  const leftArray = [];
  const rightArray = [];
  for (let i = 0; i < array.length; i++) {
    if (i < Math.floor(array.length / 2)) {
      leftArray.push(array[i]);
    } else {
      rightArray.push(array[i]);
    }
  }
  const sortedLeftArr = mergeSort(leftArray);
  const sortedRightArr = mergeSort(rightArray);
  return mergeTwoSortedArrays(sortedLeftArr, sortedRightArr);
}

function mergeTwoSortedArrays(array1, array2) {
  const result = [];
  let p1 = 0;
  let p2 = 0;
  while (p1 < array1.length || p2 < array2.length) {
    if (p1 === array1.length) {
      result.push(array2[p2]);
      p2++;
    } else if (p2 === array2.length) {
      result.push(array1[p1]);
      p1++;
    } else if (array1[p1] < array2[p2]) {
      result.push(array1[p1]);
      p1++;
    } else {
      result.push(array2[p2]);
      p2++;
    }
  }
  return result;
}
// TODO IN Place
function mergeTwoArraysInPlace(array, left, right) {
  let p1 = leftStart;
  let p2 = leftEnd + 1;
  while (p1 <= leftEnd || p2 <= rightEnd) {
    if (p1 > leftEnd) {
    }
  }
}
// console.log(mergeSort([7, 4, 5, 6, 1]));

// [2,4,6,1,3,7]
