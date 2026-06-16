// Sum array

// Input: [1,2,3,4] →

// Output:10

function sum(myArray) {
  let total = 0;
  for (let item of myArray) {
    total = total + item;
  }
  console.log(total);
  return total;
}

sum([1, 2, 3, 4]);
