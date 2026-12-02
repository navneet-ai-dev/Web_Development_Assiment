function replaceWord(sentence,oldWord,newWord){ var pattern=new RegExp("\\b"+oldWord.replace(/[.*+?^${}()|[\\]\\\\]/g,"\\\\$&")+"\\b","g"); return sentence.replace(pattern,newWord); }
console.log(replaceWord("JavaScript is useful. I use JavaScript daily.","JavaScript","Python"));
