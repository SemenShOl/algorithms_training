function maxHeapify(array, index) {
  const left = getLeft(array, index);
  const right = getRight(array, index);
  console.log(left);
  console.log(right);
  if (left === -1 && right === -1) {
    return array;
  }
  let largest = -1;
  if (left > right) {
    largest = (index + 1) * 2 - 1;
  } else {
    largest = (index + 1) * 2;
  }
  if (array[index] < array[largest]) {
    let tmp = array[index];
    array[index] = array[largest];
    array[largest] = tmp;
  }
  console.log(array);
  console.log("largest: ", largest);
  return maxHeapify(array, largest);
}

function getLeft(array, index) {
  return (index + 1) * 2 - 1 < array.length ? array[(index + 1) * 2 - 1] : -1;
}
function getRight(array, index) {
  return (index + 1) * 2 < array.length ? array[(index + 1) * 2] : -1;
}

//  4
// / \
// 5   6

console.log(maxHeapify([4, 10, 3, 5, 1], 0));

// [2,3,4,5,6]
