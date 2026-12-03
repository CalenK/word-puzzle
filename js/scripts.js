function blankVowel(vowel) {
  let vowelArr = [a, e, i, o, u];
  vowelArr.for(function(dash) {
    const indexOfVowel = dash.indexOf(vowel);
    if (indexOfVowel === true) {
      p.append("-");
    } else {
     p.append(dash); 
    }
  });
  return p;
}