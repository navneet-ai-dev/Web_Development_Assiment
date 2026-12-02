var matrix=[[2,4,6],[1,3,5],[7,8,9]], diagonal=0;
for(var r=0;r<3;r++){ var rowSum=0,colSum=0; for(var c=0;c<3;c++){ rowSum+=matrix[r][c]; colSum+=matrix[c][r]; if(r===c)diagonal+=matrix[r][c]; } console.log("Row "+(r+1)+":",rowSum); console.log("Column "+(r+1)+":",colSum); }
console.log("Main diagonal:",diagonal);
