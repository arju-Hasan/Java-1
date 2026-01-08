function fiendEven(arr) {
  let evens = [];
  for (let num of arr) {
    if (num % 2 === 0) {
      evens.push(num);
    }
  }
  return evens;
}
console.log(fiendEven([5, 8, 3, 9, 4, 6, 7]));
