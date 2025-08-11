function move(array, what, where) {
  const num = array[what];
  for (let i = what; i > where; i--) {
    array[i] = array[i - 1];
  }
  array[where] = num;
  return array;
}

// [1, 2, 4, 5, 6, 3]
console.log(move([1, 2, 4, 5, 6, 3], 5, 2));
