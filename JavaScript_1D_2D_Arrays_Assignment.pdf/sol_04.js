var numbers=[12,45,23,45,9,31,45,23], largest=-Infinity, second=-Infinity;
for(var i=0;i<numbers.length;i++){ if(numbers[i]>largest){second=largest;largest=numbers[i];} else if(numbers[i]<largest && numbers[i]>second) second=numbers[i]; }
if(second===-Infinity) console.log("Second distinct largest number does not exist"); else console.log("Second largest distinct number:",second);
