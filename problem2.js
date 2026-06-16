// Palindrome check

// Example: isPalindrome("madam")

// Output: true

const givenString = 'madam';

function isPalindrome(givenString) {
  const reverseString = givenString.split('').reverse().join('');
  const result = givenString === reverseString;
  console.log(result);
  return result;
}

isPalindrome(givenString);
