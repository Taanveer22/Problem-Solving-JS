// Second largest Number

// Input: [10,30,50,20] →

// Output: 30

function findSecondLargest(myArray) {
  const smallToBig = myArray.sort((a, b) => {
    return a - b;
  });
  console.log(smallToBig);

  const result = myArray[myArray.length - 2];
  console.log(result);
  return result;
}

findSecondLargest([10, 30, 50, 20]);
