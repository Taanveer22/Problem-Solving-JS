// Capitalize words

// Input: "front end developer" →

// Output:"Front End Developer"

function capitalizeWords(myString) {
  const result = myString
    .split(' ')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ');
  console.log(result);
}
capitalizeWords('front end');
