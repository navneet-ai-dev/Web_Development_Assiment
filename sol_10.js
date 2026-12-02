var matrix=[[1,2,3],[4,5,6]], transpose=[];
for(var c=0;c<matrix[0].length;c++){ var row=[]; for(var r=0;r<matrix.length;r++) row.push(matrix[r][c]); transpose.push(row); }
console.log(transpose);
