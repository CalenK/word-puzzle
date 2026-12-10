function blankVowel(input) {
  const p = document.querySelector("p#puzzle");
  p.innerText = "";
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
  const answerBtn = document.querySelector("button#answer");
  const resetBtn = document.querySelector("button#reset");
  const sentence = document.getElementById("text-sentence").value;
  document.getElementById("sentence").innerText = sentence;
  blankVowel(sentence);
  document.querySelector("form").setAttribute("class", "hidden");
  answerBtn.classList.remove("hidden");

  answerBtn.addEventListener("click", function() {
    document.getElementById("puzzle").setAttribute("class", "hidden");
    document.getElementById("sentence").removeAttribute("class");
    resetBtn.classList.remove("hidden");
    answerBtn.setAttribute("class", "hidden");
  });

  resetBtn.addEventListener("click", function() {
    document.querySelector("form").removeAttribute("class");
    document.getElementById("puzzle").innerText = null;
    document.getElementById("sentence").innerText = null;
    document.getElementById("sentence").setAttribute("class", "hidden");
    resetBtn.setAttribute("class", "hidden");
  });
}

window.addEventListener("load", function() {
  document.querySelector("form").addEventListener("submit", handleFormSubmission);
});