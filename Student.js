// Array of students with their marks
let Students = [
  { name: "Saad", Marks: [65, 73, 45] },
  { name: "Ali", Marks: [85, 93, 55] },
  { name: "Shayan", Marks: [67, 96, 47] },
];

const MAX_Marks = 100; // Maximum marks possible

// Function to add new marks to a student's record
const AddMarks = (marksArr, newMarks) => marksArr.push(newMarks);

// Adding extra marks for each student
AddMarks(Students[0].Marks, 97);
AddMarks(Students[1].Marks, 78);
AddMarks(Students[2].Marks, 69);

const countOperation = createOperationCounter(); // Initialize operation counter

// Function to calculate average of marks
function calAverage(marksArr) {
  countOperation("Calculated Average");
  let sum = 0;
  for (let mark of marksArr) {
    sum += mark;
  }
  return sum / marksArr.length;
}

// Displaying averages of each student
console.log(calAverage(Students[0].Marks));
console.log(calAverage(Students[1].Marks));
console.log(calAverage(Students[2].Marks));

// Function to find the student with the highest average
const FindingTopStudent = (Students) => {
  countOperation("topScorer called");

  let topStudent = Students[0];
  let topAvg = calAverage(Students[0].Marks);

  for (let i = 1; i < Students.length; i++) {
    let avg = calAverage(Students[i].Marks);
    if (avg > topAvg) {
      topAvg = avg;
      topStudent = Students[i];
    }
  }

  console.log("Top Student:", topStudent.name, "with average:", topAvg);
};

// Function to get grade from marks
function getGrade(mark) {
  if (mark >= 90) return "A";
  else if (mark >= 75) return "B";
  else if (mark >= 50) return "C";
  else return "F";
}

// Display grades of each student
Students.forEach((student) => {
  let grade = student.Marks.map(getGrade);
  console.log(student.name, "Grades:", grade);
});

// Filter top scorers above a given limit
let limitScore = 70;
const topScorer = Students.filter(
  (student) => calAverage(student.Marks) > limitScore
).map((student) => student.name);

console.log("Top scorers above", limitScore, ":", topScorer);

// Function to calculate total marks
function Total(marksArr) {
  return marksArr.reduce((sum, mark) => sum + mark, 0);
}

// Displaying total marks for each student
console.log("Saad total:", Total(Students[0].Marks));
console.log("Ali total:", Total(Students[1].Marks));
console.log("Shayan total:", Total(Students[2].Marks));

// Before and after updates to student records
console.log("Before:", Students[0].name, Students[0].Marks);
Students[0].name = "Saad Khan";
Students[0].Marks.push(100);
Students[0].grade = "A";
console.log("After:", Students[0]);

console.log("Before:", Students[1].name, Students[1].Marks);
Students[1].name = "Ali Khan";
Students[1].Marks.push(26);
Students[1].grade = "B";
console.log("After:", Students[1]);

console.log("Before:", Students[2].name, Students[2].Marks);
Students[2].name = "Shayan Khan";
Students[2].Marks.push(69);
Students[2].grade = "A";
console.log("After:", Students[2]);

// Function to count operations
function createOperationCounter() {
  let count = 0;
  return function (operationName) {
    count++;
    console.log(`operation #${count} : ${operationName}`);
  };
}

// Display all students with their marks
Students.forEach(({ name, Marks }) => {
  console.log(name, Marks);
});

// Separate student objects
const Student1 = { name: "Saad Khan", Marks: 26, grade: "B" };
const Student2 = { name: "Ali", Marks: 69, grade: "A" };
const Student3 = { name: "Shayan Khan", Marks: 69, grade: "A" };

// Combine them into an array
const allStudents = [Student1, Student2, Student3];
console.log(allStudents);

// Process function with callback
function process(callback) {
  for (let student of allStudents) {
    callback(student);
  }
}

// Callback to check pass/fail
process(function (student) {
  if (student.Marks >= 50) {
    console.log(student.name + " Passed");
  } else {
    console.log(student.name + " Failed");
  }
});
