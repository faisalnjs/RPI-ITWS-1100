/* Lab 5 JavaScript — Fall 2026
   -----------------------------
   You will write validate() TWO ways: with if statements (Task 2), then with a
   for loop (Task 3). Keep both in this file — comment out the first one when you
   write the loop, so the progression stays visible.

   Rules for both versions:
     - validate(form) takes the FORM and reads fields as form.firstName.value
       (the form is an object; each field is a property on it — dot notation).
     - Check the fields IN ORDER: firstName, lastName, title, org, pseudonym, comments.
       (The nickname field's id is "pseudonym".)
     - As you check, BUILD AN HTML STRING listing every blank field, in order.
     - Move focus to the FIRST blank field (not the last).
     - Treat comments as blank if it still says "Please enter your comments".
     - validate() RETURNS true if the form is good, false if any field is blank.
     - Based on that result, drop your message into the #formResult block with
       innerHTML — an error list (class "errormsg") or a success message
       (class "successmsg"). Add .successmsg to lab5.css to make it green.
     - Use let / const (never var), and always use curly braces. */


// ===== Task 2 — validate with IF statements ================================
// The FIRST field is done for you as a model. Do the other five the same way,
// in order; then make the cursor land on the FIRST blank field, not the last.
// function validate(form) {
//   const result = document.getElementById("formResult");
//   let errors = "";

//   let firstErroredInput = null;

//   if (form.firstName.value === "") {
//     errors += "<li>You must enter a first name</li>";
//     if (!firstErroredInput) {
//       firstErroredInput = form.firstName;
//     }
//   }

//   // TODO: lastName, title, org, pseudonym (the nickname field), comments — in order.
//   //   (comments counts as blank if it is "" OR "Please enter your comments")

//   if (form.lastName.value === "") {
//     errors += "<li>You must enter a last name</li>";
//     if (!firstErroredInput) {
//       firstErroredInput = form.lastName;
//     }
//   }
//   if (form.title.value === "") {
//     errors += "<li>You must enter a title</li>";
//     if (!firstErroredInput) {
//       firstErroredInput = form.title;
//     }
//   }

//   if (form.org.value === "") {
//     errors += "<li>You must enter an organization</li>";
//     if (!firstErroredInput) {
//       firstErroredInput = form.org;
//     }
//   }

//   if (form.pseudonym.value === "") {
//     errors += "<li>You must enter a nickname</li>";
//     if (!firstErroredInput) {
//       firstErroredInput = form.pseudonym;
//     }
//   }

//   if ((form.comments.value === "") || (form.comments.value === PLACEHOLDER)) {
//     errors += "<li>You must enter comments</li>";
//     if (!firstErroredInput) {
//       firstErroredInput = form.comments;
//     }
//   }

//   firstErroredInput?.focus();

//   // Show the result, based on whether anything was blank:
//   if (errors !== "") {
//     result.innerHTML = "<ul class='errormsg'>" + errors + "</ul>";  // main tag carries the class
//     return false;
//   }
//   result.innerHTML = "<p class='successmsg'>Form submitted successfully!</p>";
//   return true;
// }


// ===== Task 3 — validate with a FOR LOOP (comment out Task 2 first) ========
// NOW a list on top earns its keep — loop over it instead of writing six ifs:
//   const requiredFields = ["firstName", "lastName", "title", "org", "pseudonym", "comments"];
  function validate(form) {
    const result = document.getElementById("formResult");
    let errors = "";
    let firstErroredInput = null;
    for (const field of form.querySelectorAll('input, textarea')) {
      if ((field.value.trim() === "") || ((field.name === "comments") && field.value === PLACEHOLDER)) {
        let fieldName = document.querySelector(`label[for="${field.name}"]`)?.textContent?.toLowerCase()?.replaceAll(':', '') || field.name;
        errors += `<li>You must enter ${fieldName.endsWith('s') ? fieldName : `${fieldName.endsWith('n') ? 'an' : 'a'} ${fieldName}`}</li>`;
        if (!firstErroredInput) {
          firstErroredInput = field;
        }
      }
    };
    firstErroredInput?.focus();
    if (errors !== "") {
      result.innerHTML = "<ul class='errormsg'>" + errors + "</ul>";
      return false;
    }
    result.innerHTML = "<p class='successmsg'>Form submitted successfully!</p>";
    return true;
  }


// ===== Comments placeholder (onfocus + the event you look up) ==============
const PLACEHOLDER = "Please enter your comments";

// Called from the textarea's onfocus: clear the placeholder, but NOT the user's text.
function clearComments() {
  const c = document.getElementById("comments");
  // TODO: if c.value is exactly PLACEHOLDER, set it to ""
  if (c.value === PLACEHOLDER) {
    c.value = '';
  }
}

// Called when the user LEAVES the comments box (hook this to the event you look
// up): if they left it empty, put the placeholder back.
function restoreComments() {
  const c = document.getElementById("comments");
  // TODO: if c.value is blank, set it back to PLACEHOLDER
  if (c.value.trim() === '') {
    c.value = PLACEHOLDER;
  }
}


// ===== Nickname line (inline output + concatenation) =======================
// Wire this to the button you add. Build "First Last is Nickname" and write it
// into your #nickOut element — do NOT use alert().
function showNickname() {
  const first = document.getElementById("firstName").value;
  const last = document.getElementById("lastName").value;
  const nick = document.getElementById("pseudonym").value;
  // TODO: build the line with + (concatenation) and write it to #nickOut:
  document.getElementById("nickOut").textContent = first + " " + last + " is " + nick;
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('input, textarea')?.focus();
});