function isPalindrome(text){ var clean=""; for(var i=0;i<text.length;i++) if(text[i]!==" ") clean+=text[i].toLowerCase();
 for(var j=0;j<clean.length/2;j++) if(clean[j]!==clean[clean.length-1-j]) return false; return true; }
console.log(isPalindrome("Never odd or even"));
