/*  js-inclass-completed.js — In-Class JavaScript (completed reference)
    --------------------------------------------------------------------
    This is the finished version of what we built in class. Every button and
    the form work. Open js-inclass-completed.html in a browser, open DevTools
    (F12) -> Console, and click the buttons to watch it run.

    Read it top to bottom alongside your notes — each section matches a step
    from the lecture. */


// ===== variables (used across today's examples) =====
const firstName = "Hector";
let age = 19;
const cutoff = 26;
const numberToCube = 5;


// ===== Output: write to the page (concatenation) =====
//   The "Write something" button calls this.
function writeIt() {
  const out = document.getElementById("output");
  out.textContent = "Hi " + firstName + "! You are " + age + " years old.";
}


// ===== Conditionals + events: greet =====
//   The "Say hi" button calls this. The if/else changes what we show.
function greet() {
  const out = document.getElementById("output");
  if (age < cutoff) {
    out.textContent = firstName + ", you are under " + cutoff +
      " — you can stay on a parent's insurance.";
  } else {
    out.textContent = firstName + ", you are " + cutoff +
      " or older — time for your own insurance.";
  }
}


// ===== Functions: cube (takes a number, RETURNS a value) =====
//   The "Cube it!" button logs: cube(numberToCube) to the Console.
function cube(n) {
  return n * n * n;
}


// ===== DOM: grab an element and change it =====
//   The "Change footer" button calls this.
function changeFoot() {
  const foot = document.querySelector("footer");
  foot.textContent = "© " + firstName + " — all rights reserved.";
}


// ===== window / document: change the browser-tab title =====
//   The "Change the tab title" button calls this.
function changeTitle() {
  document.title = "Changed by JavaScript!";
}


// ===== Loops: count to 10 with POST-increment (i++) =====
//   The "Count to 10" button calls this.
function countTo10() {
  const out = document.getElementById("output");
  let line = "";
  for (let i = 1; i <= 10; i++) {
    line = line + i + " ";
  }
  out.textContent = line;
}


// ===== Loops: count to 10 with PRE-increment (++i) — same result here =====
//   The "Count to 10 (++i)" button calls this.
function countTo10Pre() {
  const out = document.getElementById("output");
  let line = "";
  for (let i = 1; i <= 10; ++i) {
    line = line + i + " ";
  }
  out.textContent = line;
}


// ===== Forms: read the fields, write them back, stop the reload =====
//   The form calls showName(this) when you submit it.
function showName(form) {
  const first = form.fname.value;
  const last = form.lname.value;
  document.getElementById("out").textContent = first + " " + last;
  return false; // returning false stops the form from submitting / reloading the page
}
