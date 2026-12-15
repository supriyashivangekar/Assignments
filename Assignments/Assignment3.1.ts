// 1. Create two arrays to store student names ["Suresh","Mahesh","Naresh"] and
// marks [75, 80, 82] Add 10 marks to each students using assignment operators and
// store it into another array, after adding 10 marks identify the average marks of all
// students

// Expected Output:
// Updated Marks:
// Suresh: 85
// Mahesh: 90
// Naresh: 92
// Average Marks: 89.0

let studentnames: string[]= ["Suresh","Mahesh","Naresh"];
let marks:number[]=[75, 80, 82];
let updatedMarks: number[]=[];
let totalAverage: number=0;

for(let i=0;i<marks.length;i++){
updatedMarks[i]=marks[i]+10;
totalAverage += updatedMarks[i];
console.log(`${studentnames[i]}: ${updatedMarks[i]}`);
}

console.log(`Average Marks: ${(totalAverage / updatedMarks.length).toFixed(1)}`);
