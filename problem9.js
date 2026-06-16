// Character frequency

// Input: "aabbbc" →

// Output: {a:2,b:3,c:1}

function characterFrequency(params) {
  let frequency = {};

  for (let character of params) {
    console.log(character);

    if (character in frequency) {
      frequency[character] = frequency[character] + 1;
    } else {
      frequency[character] = 1;
    }
  }
  console.log(frequency);
}

characterFrequency('aabbbc');
