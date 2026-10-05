/*  js-inclass.js — In-Class JavaScript
    -------------------------------------
    Your variables and functions go here. js-inclass.html is already built for
    you — it has the buttons and form that call the functions you'll write below.
    Open the page in a browser, and the Console in DevTools, to see output.

    Write the code your instructor shows you under the matching header, save,
    and reload the page. */


// ===== variables (used across today's examples) =====
const firstName = "Hector";
let age = 19;
const cutoff = 26;
const numberToCube = 5;

// ===== Output: write something to the page =====
document.write(firstName + " is " + age);

// ===== Conditionals: if / else =====
//   (change what shows based on age vs. cutoff)
if (age < cutoff) {
   document.write("can stay on the family plan");
} else {
   document.write("needs their own plan");
}

// ===== Loops: count to 10 =====
//   (the "Count to 10" button calls countTo10() — a for loop)
function countTo10() {
   for (let i = 1; i <= 10; i++) {
      document.write(i + " ");
   }
}

function countTo10Pre() {
   for (let i = 1; i <= 10; ++i) {
      document.write(i + " ");
   }
}

// ===== Functions: cube =====
//   (the "Cube it!" button calls cube(numberToCube))
function cube(n) {
   // return n * n * n;
   return n**3;
}

// ===== Events: greet =====
//   (the "Say hi" button calls greet())
function greet() {
   console.log("Hello, " + firstName + "!");
}

// ===== DOM: change elements =====
//   (the "Write something" / "Change footer" buttons call writeIt() / changeFoot())
function writeIt() {
   const element = document.getElementById("output");
   element.innerHTML = "Some new text";
   console.log("#output changed");
}

function changeFoot() {
   document.getElementsByTagName("footer")[0].innerHTML = "Hello World!";
   console.log("footer[0] changed");
}

// ===== window / document: changeTitle =====
//   (the "Change the tab title" button calls changeTitle())
function changeTitle() {
   document.title = "New Title!";
   console.log("title changed");
}

// ===== Forms: read & respond =====
//   (the form calls showName(this) — read .value, write it back, return false)
function showName(f) {
   const full = f.fname.value + " " + f.lname.value;
   document.getElementById("out").textContent = full;
   console.log("submitted:", full);
   return false; // stay on the page for the demo
}
