var students=[{id:1,name:"Aarav",marks:95},{id:2,name:"Riya",marks:82},{id:3,name:"Kabir",marks:68},{id:4,name:"Meera",marks:54},{id:5,name:"Dev",marks:39},{id:6,name:"Tara",marks:75}];
function assignGrades(list){ for(var i=0;i<list.length;i++){ var m=list[i].marks; if(m>=90)list[i].grade="A"; else if(m>=75)list[i].grade="B"; else if(m>=60)list[i].grade="C"; else if(m>=40)list[i].grade="D"; else list[i].grade="F"; } return list; }
console.log(assignGrades(students));
