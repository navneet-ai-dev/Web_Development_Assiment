var employees=[{employeeId:1,name:"Aarav",department:"Sales",salary:30000},{employeeId:2,name:"Riya",department:"IT",salary:45000},{employeeId:3,name:"Kabir",department:"Sales",salary:32000},{employeeId:4,name:"Meera",department:"HR",salary:35000},{employeeId:5,name:"Dev",department:"IT",salary:50000},{employeeId:6,name:"Tara",department:"Sales",salary:28000}];
function showDepartment(list,dept){for(var i=0;i<list.length;i++)if(list[i].department===dept)console.log(list[i]);}
function increaseSalary(list,dept,percent){for(var i=0;i<list.length;i++)if(list[i].department===dept)list[i].salary+=list[i].salary*percent/100;}
showDepartment(employees,"Sales"); increaseSalary(employees,"Sales",10); console.log(employees);
