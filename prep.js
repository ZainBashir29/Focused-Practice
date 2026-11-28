// Online JavaScript compiler (editor)
// Write and run JavaScript online using this JS editor.

console.log("Try clicking the Run button.");

// function secondLargest(arr) {
//   let largest_num = -Infinity;
//   let second_largest = -Infinity;

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > largest_num) {
//       largest_num = arr[i];
//     }
//   }

//   for (let j = 0; j < arr.length; j++) {
//     if (arr[j] > second_largest && arr[j] !== largest_num) {
//       second_largest = arr[j]
//     }
//   }

//   return second_largest === -Infinity ? null: second_largest;
// }

// function secondLargest(arr) {
//   if (arr.length <= 1) {
//     return null;
//   }

//   let  largest = -Infinity;
//   let secondLargest = -Infinity;
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > largest) {
//       secondLargest = largest;
//       largest = arr[i];
//     } else if (arr[i] < largest && arr[i] > secondLargest) {
//       secondLargest = arr[i];
//     }
//   }

//   return secondLargest === -Infinity ? null : secondLargest;
// }

function secondLargest(arr) {
  if (arr.length <= 1) {
    return null;
  }

  let largest = arr[0];
  let secondLargest;
  let foundSecond = false;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      secondLargest = largest;
      largest = arr[i];
      foundSecond = true;
    } else if (arr[i] < largest && (!foundSecond || arr[i] > secondLargest)) {
      secondLargest = arr[i];
      foundSecond = true;
    }
  }

  return !foundSecond ? null : secondLargest;
}

// console.log(secondLargest([10, 5, 20, 20, 8]))
// console.log(secondLargest([5, 5, 5]))
// console.log(secondLargest([-10, -5, -20]))
// console.log(secondLargest([]))
// console.log(secondLargest([8]))

function mostFrequentNumber(arr) {
  if (arr.length <= 1) {
    return null;
  }

  const map = new Map();

  for (let i = 0; i < arr.length; i++) {
    if (map.has(arr[i])) {
      map.set(arr[i], map.get(arr[i]) + 1);
    } else {
      map.set(arr[i], 1);
    }
  }

  let maxFrequency = 1;
  let mostFrequent;

  for (const [number, frequency] of map) {
    if (frequency > maxFrequency) {
      maxFrequency = frequency;
      mostFrequent = number;
    }
  }

  return mostFrequent ?? null;
}

console.log(mostFrequentNumber([1, 2, 3, 2, 4, 1, 2, 5]));
console.log(mostFrequentNumber([4, 4, 2, 2, 5]));
// Expected: 4

console.log(mostFrequentNumber([2, 2, 4, 4, 5]));
// Expected: 2

console.log(mostFrequentNumber([7, 3, 9, 1]));
// Expected: 7

console.log(mostFrequentNumber([-2, -2, -5, -5, -5]));
// Expected: -5
