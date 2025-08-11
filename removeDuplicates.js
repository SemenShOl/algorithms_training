function removeDuplicates(nums) {
  let counter = 1;
  let activeNum = nums[0];
  let changePlace = 0;
//   1,1,2,3,4,4,4*,4,5
// 1,1,1,2,3,3,4,4,4,5,5
// 1,1,2,1*,3,3,4,4,4,5,5
// 3,3,1*,4,4,4,5,5
// 3,3,4,4,5,5,1,
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] === activeNum) {
      counter++;
      if (counter === 3) {
        changePlace = i;
        counter = 1;
        break;
      }
    } else {
      activeNum = nums[i];
      counter = 1;
    }
  }
  for (let i = changePlace+1; i < nums.length; i++) {
    if (activeNum === nums[i]) {
      counter++;
      if (counter === 2) {
        let temp = nums[changePlace];
        nums[changePlace] = activeNum;
        nums[i] = temp;
        changePlace++;
      }
      //   if (counter === 3 && changePlace === 0) {
      //     changePlace = i;
      //   }
    } else {
      activeNum = nums[i];
      let temp = nums[changePlace];
      nums[changePlace] = activeNum;
      nums[i] = temp;
      changePlace++;
      counter = 1;
    }
    console.log(nums);
  }
  return changePlace + 1;
}

console.log(removeDuplicates([1, 1, 1, 2, 2, 3]));
