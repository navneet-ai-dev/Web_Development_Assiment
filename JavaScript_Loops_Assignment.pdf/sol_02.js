var weeklySaving=500, target=2200, balance=0, week=0;
while(balance<target){ week++; balance+=weeklySaving; console.log("Week "+week+":",balance); }
console.log("Weeks required:",week);
