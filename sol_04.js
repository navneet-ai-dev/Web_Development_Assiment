var choices=[1,2,3,4], index=0, choice;
do {
 choice=choices[index]; console.log("Menu displayed");
 if(choice===1) console.log("Option 1 selected");
 else if(choice===2) console.log("Option 2 selected");
 else if(choice===3) console.log("Option 3 selected");
 else console.log("Thank you. Exiting kiosk.");
 index++;
} while(choice!==4 && index<choices.length);
