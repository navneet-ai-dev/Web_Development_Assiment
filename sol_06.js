var values=[10,20,30,40,50], k=2, rotated=[];
k=k%values.length;
for(var i=0;i<values.length;i++) rotated[(i+k)%values.length]=values[i];
console.log(rotated);
