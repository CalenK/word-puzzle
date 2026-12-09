function blankVowel(input) {
  //const p = document.querySelector("p#puzzle");
  let vowelArr = ["a", "e", "i", "o", "u"];
  for (let i = 0; i < input.length; i++) {
    const c = input[i].toLowerCase();
    const isVowel = vowelArr.includes(c);
    if (isVowel === true) {
     p.append("-");
    } else {
      p.append(c);
    } 
  };
  // vowelArr.forEach(function(vowel) {
  //   const indexOfVowel = input.indexOf(vowel);
  //   console.log(indexOfVowel);
  //   if (indexOfVowel > -1) {
  //     p.append("-");
  //   } else {
  //    p.append(vowel); 
  //   }
  // });
  return p;
}

function handleFormSubmission(event) {
  event.preventDefault();
  const sentence = document.getElementById("text-sentence").value;
  document.getElementById("sentence").innerText = sentence;
  let puzzle = sentence.blankVowel(input);
  if (puzzle) {
    document.querySelector("p#puzzle").append(puzzle);
  }
}

window.addEventListener("load", function() {
  document.querySelector("form").addEventListener("submit", handleFormSubmission);
})