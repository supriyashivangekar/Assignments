let employee={name: "supriya", company:"CGI", role:"Tester"};

let keys = Object.keys(employee);

for (let i = 0; i < keys.length; i++) {
    console.log(keys[i]); 
   console.log(employee[keys[i] as keyof typeof employee]);
}