function removeDuplicates(arr) {
  if (arr.length === 1) {
    return null;
  }

  let i = 0;
  let j = 1;
  while (j <= arr.length - 1) {
    if (arr[j] !== arr[i]) {
      i++;
      arr[i] = arr[j];
    }
    j++;
  }

  return i + 1;
}

console.log(removeDuplicates([1, 1, 2, 2, 3, 4, 4, 5]));
