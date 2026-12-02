var values=[3,5,3,2,5,3,8,2], counted=[];
for(var i=0;i<values.length;i++){ if(counted.indexOf(values[i])===-1){ var count=0; for(var j=0;j<values.length;j++) if(values[j]===values[i])count++; console.log(values[i]+" occurs "+count+" times"); counted.push(values[i]); } }
