var employees=[{id:1,name:"Aarav",department:"Sales",salary:30000},{id:2,name:"Riya",department:"IT",salary:45000},{id:3,name:"Kabir",department:"Sales",salary:32000},{id:4,name:"Meera",department:"HR",salary:35000},{id:5,name:"Dev",department:"IT",salary:50000},{id:6,name:"Tara",department:"Sales",salary:28000}];
function searchEmployee(list,id){for(var i=0;i<list.length;i++)if(list[i].id===id)return list[i];return null;}
function highestSalary(list){if(list.length===0)return null;var top=list[0];for(var i=1;i<list.length;i++)if(list[i].salary>top.salary)top=list[i];return top;}
console.log(searchEmployee(employees,2)||"Employee not found"); console.log(searchEmployee(employees,99)||"Employee not found"); console.log(highestSalary(employees));
