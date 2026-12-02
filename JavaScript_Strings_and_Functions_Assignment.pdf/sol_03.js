function analyzeText(text){ var vowels=0, consonants=0, digits=0, spaces=0, special=0;
 for(var i=0;i<text.length;i++){ var ch=text[i], code=text.charCodeAt(i), lower=ch.toLowerCase();
 if("aeiou".indexOf(lower)!==-1) vowels++; else if((code>=65&&code<=90)||(code>=97&&code<=122)) consonants++; else if(code>=48&&code<=57) digits++; else if(ch===" ") spaces++; else special++; }
 return {vowels:vowels,consonants:consonants,digits:digits,spaces:spaces,special:special}; }
console.log(analyzeText("Hello World 123!"));
