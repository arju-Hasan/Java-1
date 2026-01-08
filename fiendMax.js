function FiendMax(arr) {
  let max = arr[0];
  for (let num of arr) {
    if (num > max) max = num;
  }
  return max;
}
console.log(FiendMax([5, 6, 7, 2, 3, 11]));
