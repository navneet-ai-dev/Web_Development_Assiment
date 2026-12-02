function analyzeSentence(sentence){ var words=sentence.trim().split(/\\s+/), longest="";
 for(var i=0;i<words.length;i++) if(words[i].length>longest.length) longest=words[i];
 return {wordCount:sentence.trim()?words.length:0,longestWord:longest}; }
console.log(analyzeSentence(" Learning JavaScript functions is interesting "));
