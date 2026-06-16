// Remove duplicates

// Input: [1,2,2,3,3,4]

// Output: [1,2,3,4]

const myArray = [1, 2, 2, 3, 3, 4];
let noDuplcate = [];

for (let element of myArray) {
  //   console.log(element);
  if (!noDuplcate.includes(element)) {
    noDuplcate.push(element);
  }
}

console.log(noDuplcate);

const noDuplcate2 = [...new Set(myArray)];
console.log(noDuplcate2);
