function selectionSort(array) {
  for (let i = 0; i < array.length; i++) {
    let min = Infinity;
    let index = 0;
    for (let j = i; j < array.length; j++) {
      if (array[j] < min) {
        min = array[j];
        index = j;
      }
    }
    let temp = array[i];
    array[i] = min;
    array[index] = temp;
  }
  return array;
}

console.log(selectionSort([5, 4, 6, 3, 2]));
