var students=[{id:1,name:"Aarav",course:"CSE",marks:75},{id:2,name:"Riya",course:"AI",marks:88}];
function addStudent(list,student){for(var i=0;i<list.length;i++)if(list[i].id===student.id){console.log("Duplicate ID");return;}list.push(student);}
function displayStudents(list){console.log(list);}
function searchStudent(list,id){for(var i=0;i<list.length;i++)if(list[i].id===id)return list[i];return null;}
function filterStudents(list,cutoff){for(var i=0;i<list.length;i++)if(list[i].marks>=cutoff)console.log(list[i]);}
function updateMarks(list,id,marks){var student=searchStudent(list,id);if(student)student.marks=marks;else console.log("Student not found");}
var menu=[{choice:1,student:{id:3,name:"Kabir",course:"IT",marks:82}},{choice:2},{choice:3,id:2},{choice:4,cutoff:80},{choice:5,id:1,marks:90},{choice:2},{choice:6}];
for(var i=0;i<menu.length;i++){var item=menu[i];if(item.choice===1)addStudent(students,item.student);else if(item.choice===2)displayStudents(students);else if(item.choice===3)console.log(searchStudent(students,item.id)||"Student not found");else if(item.choice===4)filterStudents(students,item.cutoff);else if(item.choice===5)updateMarks(students,item.id,item.marks);else if(item.choice===6){console.log("Exit");break;}}
