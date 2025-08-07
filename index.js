// 1. Empty array using literal notation
let studentNames = [];

// 2. Empty array using object notation
let studentNamesObj = new Array();

// 3. Strings array
let fruits = ["Apple", "Banana", "Mango"];

// 4. Numbers array
let marks = [95, 88, 76];

// 5. Boolean array
let flags = [true, false, true];

// 6. Mixed array
let mixed = ["Ali", 21, true, null];

let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil.", "PhD"];
document.write("<h3>Qualifications:</h3>");
for (let i = 0; i < qualifications.length; i++) {
  document.write((i + 1) + ") " + qualifications[i] + "<br>");
}

let students = ["Michael", "John", "Tony"];
let scores = [320, 230, 480];
let totalMarks = 500;

for (let i = 0; i < students.length; i++) {
  let percentage = (scores[i] / totalMarks) * 100;
  document.write("Score of " + students[i] + " is " + scores[i] + ". Percentage: " + percentage + "%<br>");
}

let colors = ["Red", "Green", "Blue"];
// Example: Add color to beginning
colors.unshift(prompt("Enter color to add at beginning:"));
document.write(colors + "<br>");

// Example: Add color to end
colors.push(prompt("Enter color to add at end:"));
document.write(colors + "<br>");

// Add two more to beginning
colors.unshift("Purple", "Orange");
document.write(colors + "<br>");

// Delete first color
colors.shift();
document.write(colors + "<br>");

// Delete last color
colors.pop();
document.write(colors + "<br>");

// Insert at specific index
let index = prompt("At which index to add color?");
let newColor = prompt("Name of color?");
colors.splice(index, 0, newColor);
document.write(colors + "<br>");

// Delete specific colors
let delIndex = prompt("Index to delete color(s)?");
let delCount = prompt("How many to delete?");
colors.splice(delIndex, delCount);
document.write(colors + "<br>");

let studentScores = [320, 230, 480, 120];
studentScores.sort();
document.write("Ordered Scores: " + studentScores);

let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
let selectedCities = cities.slice(2, 4);
document.write("Selected Cities: " + selectedCities);

let arr = ["This", " is", " my", " cat"];
let result = arr.join("");
document.write("String: " + result);

let devices = ["keyboard", "mouse", "printer", "monitor"];
for (let i = 0; i < devices.length; i++) {
  document.write("Out: " + devices[i] + "<br>");
}

let manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<select>");
for (let i = 0; i < manufacturers.length; i++) {
  document.write("<option>" + manufacturers[i] + "</option>");
}
document.write("</select>");
