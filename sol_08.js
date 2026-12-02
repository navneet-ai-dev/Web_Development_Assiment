var ids=[101,102,103,104], stock=[25,12,30,8], soldId=103, quantity=7, found=false;
for(var i=0;i<ids.length;i++){ if(ids[i]===soldId){ found=true; if(quantity<=stock[i]) stock[i]-=quantity; else console.log("Not enough stock"); break; } }
if(!found) console.log("Product ID not found"); else console.log("Updated stock:",stock);
