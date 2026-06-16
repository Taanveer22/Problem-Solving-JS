// Count vowels

// Example: countVowels("javascript")

// Output: 3

const givenString = 'madam';

function countVowels(params) {
  let vowels = 'aeiouAEIOU';
  let count = 0;

  for (let letter of givenString) {
    console.log(letter);
    if (vowels.includes(letter)) {
      count = count + 1;
    }
  }
  console.log(count);
  return count;
}

countVowels(givenString);
