function quickSort(array) {
  if (array.length <= 1) {
    return array;
  }
  const middle = Math.floor(array.length / 2);
  const pivot = array[middle];
  const left = [];
  const right = [];
  array.forEach((number, index) =>
    number <= pivot
      ? index != middle && left.push(number)
      : index != middle && right.push(number)
  );
  const sortedLeft = quickSort(left);
  const sortedRight = quickSort(right);
  return [...sortedLeft, pivot, ...sortedRight];
}

console.log(quickSort([6, 4, 5, 2, 3, 1]));

// [1,3,2]
// [1,2]
