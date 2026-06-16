// Array includes?

// Input: contains([1,2,3],2) →

// Output: true

function containsItem(myArray, target) {
  const result = myArray.includes(target);
  console.log(result);
  return result;
}

containsItem([1, 2, 3], 2);
