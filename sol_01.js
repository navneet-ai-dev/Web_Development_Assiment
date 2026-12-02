var students=[{studentId:1,name:"Aarav",age:19,course:"CSE",marks:85},{studentId:2,name:"Riya",age:20,course:"AI",marks:91},{studentId:3,name:"Kabir",age:18,course:"IT",marks:76}];
function displayStudent(student){ console.log("ID:",student.studentId,"Name:",student.name,"Age:",student.age,"Course:",student.course,"Marks:",student.marks); }
for(var i=0;i<students.length;i++){ displayStudent(students[i]); console.log("Name and marks:",students[i].name,students[i].marks); }
