function formatFullName(firstName,middleName,lastName){ var parts=[firstName,middleName,lastName], result=[];
 for(var i=0;i<parts.length;i++){ var part=parts[i].trim(); if(part) result.push(part.charAt(0).toUpperCase()+part.slice(1).toLowerCase()); }
 return result.join(" "); }
console.log(formatFullName(" aNITA "," "," SHARMA "));
