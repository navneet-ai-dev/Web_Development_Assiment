var a=[2,6,9,15], b=[1,4,10,12,18], merged=[], i=0, j=0;
while(i<a.length && j<b.length){ if(a[i]<b[j]) merged.push(a[i++]); else merged.push(b[j++]); }
while(i<a.length) merged.push(a[i++]);
while(j<b.length) merged.push(b[j++]);
console.log(merged);
