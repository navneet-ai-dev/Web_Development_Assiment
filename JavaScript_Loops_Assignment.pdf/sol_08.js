var rows=3, seats=4;
for(var r=1;r<=rows;r++){
 var line="Row "+r+": ";
 for(var s=1;s<=seats;s++) line+="Seat "+s+(s<seats?", ":"");
 console.log(line);
}
