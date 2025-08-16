// ------------------------------
// Task 1 — Array warm‑up (no loops)
// ------------------------------
console.log("\\nTask 1 — Array warm‑up");
let people = ["Adam", "Mia", "Jamal", "Sara", "Omar", "Nina"];

// 1) Remove the person at the FRONT who decided to leave.
people.shift();
console.log(people);
// 2) Add "Luna" to the VERY FRONT.
people.unshift("Luna");
console.log(people);
// 3) Move the LAST TWO people to be right AFTER the first element (keep their order).
lastt=people.slice(4)
//console.log(lastt);
people.splice(4,2)
people.splice(1,0,...lastt)


console.log("people =", people); // ["Luna", "Omar", "Nina", "Mia", "Jamal", "Sara"]

// ------------------------------
// Task 2 — Small decisions with logical operators
// ------------------------------
console.log("\\nTask 2 — Decisions with && and ||");
let a = 12;
let b = 5;
let c = 0;

// Create a variable 'isNiceNumber' that is TRUE only if:
//   - a is even AND b is odd OR c is NOT truthy (use !c)
// Use &&, ||, and !
let isNiceNumber;
if ((a%2==0&&b%2!=0)||!c){
    isNiceNumber=true;
}else{
    isNiceNumber=false;
}
console.log("isNiceNumber =", isNiceNumber); // true


// ------------------------------
// Task 3 — Array membership without loops
// ------------------------------
console.log("\\nTask 3 — Array membership without loops");
let cartA = ["Phone", "Headphones", "Charger"];
let cartB = ["Laptop", "Camera"];

// Create 'hasTechDeal' that is TRUE if EITHER cart contains "Laptop" OR "Camera".
// Use includes or indexOf (no loops).
let hasTechDeal;
if(cartA.includes("Laptop")||cartA.includes("Camera")||cartB.includes("Laptop")||cartB.includes("Camera")){
 hasTechDeal=true;
}else{
     hasTechDeal=false;
}

console.log("hasTechDeal =", hasTechDeal);


// ------------------------------
// Task 4 — Truthy vs Falsy (no loops)
// ------------------------------
console.log("\\nTask 4 — Truthy vs Falsy");
let values = [0, "hi", "", 42, null];

// Create two arrays: truthy and falsy. Then, using if/else for EACH element by index,
// push the value into the correct array. Use the logical NOT operator to test falsy.
let truthy = [];
let falsy = [];

// value at index 0
// if value is falsy, push it to falsy array
// if value is truthy, push it to truthy array
if (values[0]===""||values[0]===0||values[0]===false||values[0]===NaN||values[0]===undefined||values[0]===null){
    falsy.push(values[0])
}else{
    truthy.push(values[0])
}
// value at index 1
// if value is falsy, push it to falsy array
// if value is truthy, push it to truthy array
if (values[1]===""||values[1]===0||values[1]===false||values[1]===NaN||values[1]===undefined||values[1]===null){
    falsy.push(values[1])
}else{
    truthy.push(values[1])
}
// value at index 2
// if value is falsy, push it to falsy array
// if value is truthy, push it to truthy array
if (values[2]===""||values[2]===0||values[2]===false||values[2]===NaN||values[2]===undefined||values[2]===null){
    falsy.push(values[2])
}else{
    truthy.push(values[2])
}
// value at index 3
// if value is falsy, push it to falsy array
// if value is truthy, push it to truthy array
if (values[3]===""||values[3]===0||values[3]===false||values[3]===NaN||values[3]===undefined||values[3]===null){
    falsy.push(values[3])
}else{
    truthy.push(values[3])
}
// value at index 4
// if value is falsy, push it to falsy array
// if value is truthy, push it to truthy array
if (values[4]===""||values[4]===0||values[4]===false||values[4]===NaN||values[4]===undefined||values[4]===null){
    falsy.push(values[4])
}else{
    truthy.push(values[4])
}

console.log("truthy =", truthy);
console.log("falsy  =", falsy);


// ------------------------------
// Task 5 — Merge settings (Object.assign) WITHOUT changing defaults
// ------------------------------
console.log("\\nTask 5 — Object.assign merge");
let defaults = { theme: "light", pageSize: 20, showTips: true };
let overrides = { theme: "", pageSize: 50 }; // falsy value "" should still override

// Create 'settings' as a MERGE of defaults and overrides WITHOUT mutating 'defaults'.
// Use Object.assign on an empty object or a shallow copy of defaults.
let settings;
settings=Object.assign({},defaults,overrides)

console.log("settings =", settings);
console.log("defaults still =", defaults);


// ------------------------------
// Task 6 — Prototypes with Object.create (no functions needed)
// ------------------------------
console.log("\\nTask 6 — Object.create basics");
let vehicleBase = {
  type: "vehicle",
  wheels: 0,
  powered: true
};

// Using Object.create, make myBike that INHERITS from vehicleBase,
// and give it its OWN properties: kind: "bike", wheels: 2, brand: "EcoRide".
let myBike;
myBike=Object.create(vehicleBase)
myBike.kind = "bike";
myBike.wheels= 2;
myBike.brand="EcoRide";
// e.g., myBike.kind = "bike"; ...

// Check prototype data access (should read from prototype if not on the object itself).
console.log("myBike.kind     =", myBike.kind);
console.log("myBike.wheels   =", myBike.wheels);
console.log("myBike.powered  =", myBike.powered);


// ------------------------------
// Task 7 — Object.keys / Object.values with decisions (no loops)
// ------------------------------
console.log("\\nTask 7 — keys & values");
let scores = { Alice: 17, Bob: 22, Carol: 22 };

// 1) Make two variables: names = Object.keys(scores), numbers = Object.values(scores)
/* TODO */
names = Object.keys(scores);
numbers = Object.values(scores);
// 2) Make 'hasBob' true if "Bob" exists in names.
let hasBob;
if(names.includes("Bob")) {hasBob=true;}
else {hasBob=false;}
// 3) Decide a winner name and store in 'winner' by comparing the known properties with if/else.
//    If there is a tie, set winner to "TIE". (No loops; compare known keys)
let winner;
if((scores.Alice>scores.Bob)&&(scores.Alice>scores.Carol)){
    winner =names[0];
}else if((scores.Bob>scores.Alice)&&(scores.Bob>scores.Carol)){
    winner =names[1];
}
else if((scores.Carol>scores.Bob)&&(scores.Carol>scores.Alice)){
    winner =names[2];
}
else{
    winner="TIE";
}
console.log("names  =", names);
console.log("numbers=", numbers);
console.log("hasBob =", hasBob);
console.log("winner =", winner);


// ------------------------------
// Task 8 — If / Else if / Else rules (ticket price)
// ------------------------------
console.log("\\nTask 8 — Ticket price rules");
let customer = { age: 20, isStudent: true, hasCoupon: true };
// Rules (in this order):
//   1) If age < 6: price = 0
//   2) Else if age <= 18 OR isStudent is true: price = 8
//   3) Else if age >= 65: price = 6
//   4) Else: price = 12
//   After that, if hasCoupon is true, subtract 2 (but not below 0).
let pric;
if(customer.age<6){
    pric=0;
}else if((customer.age<=18)||(customer.isStudent===true)){
    pric=8;
}else if(customer.age>=65){
    pric=6;
}else{
    pric=12;
}
let price;
if(customer.hasCoupon===true&&pric>=2){
    price=pric-2;
}
console.log("price =", price);


// ------------------------------
// Task 9 — String methods
// ------------------------------
console.log("\\nTask 9 — String methods");
let rawName = "   PreProgramming JavaScript   ";

// Create 'displayName' so that:
//   - trims spaces
//   - first letter uppercase
//   - rest lowercase (for the first word only is OK here)
let displayName;
let trm =rawName.trim();
let upr=trm[0].toUpperCase() ;
rawName=upr+trm.slice(1,24).toLowerCase();
rawName.toLowerCase();
displayName=rawName;
console.log(displayName);
// Create 'hasProgram' that is TRUE if the (trimmed, lowercased) string contains "program".
let hasProgram;

if(trm.toLowerCase().includes("program")){
    hasProgram=true;
}else{
    hasProgram=false;
}

console.log("displayName =", displayName);
console.log("hasProgram  =", hasProgram);

