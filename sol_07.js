var start=4, end=16, count=0, even=[];
for(var i=start;i<=end;i++){ if(i%2===0){ even.push(i); count++; } }
console.log("Even numbers:",even.join(", "));
console.log("Count:",count);
