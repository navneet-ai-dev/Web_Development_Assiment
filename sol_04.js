var students=[{id:1,name:"Aarav",course:"JavaScript",marks:85},{id:2,name:"Riya",course:"HTML",marks:91},{id:3,name:"Kabir",course:"JavaScript",marks:76},{id:4,name:"Meera",course:"Python",marks:68},{id:5,name:"Dev",course:"HTML",marks:72},{id:6,name:"Tara",course:"JavaScript",marks:88},{id:7,name:"Ish",course:"Python",marks:79},{id:8,name:"Nia",course:"HTML",marks:55}];
function filterCourse(list,course){ for(var i=0;i<list.length;i++)if(list[i].course===course)console.log(list[i]); }
function filterMarks(list,cutoff){ for(var i=0;i<list.length;i++)if(list[i].marks>=cutoff)console.log(list[i]); }
filterCourse(students,"JavaScript"); filterMarks(students,75);
