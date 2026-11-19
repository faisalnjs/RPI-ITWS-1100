/* Lab 8 — projects.js (starter)
   -------------------------------
   Copy this file into your site where your information architecture says it
   belongs, and link it at the bottom of the body (or in the head with defer).
   This page must be served over http (VS Code Live Server locally; your
   deployed site counts) — a double-clicked file:// page can't fetch.
   Remember why? It's in your README.

   One rule to know before you choose where things live: fetch() resolves a
   relative path against the PAGE's URL, not against this file. The path
   below is a placeholder — make it the path from your projects page to
   wherever you put your JSON.

   Rules, as always: let/const only, always curly braces, no alert(),
   no onclick= attributes. jQuery is optional in this lab — fetch is built
   into the browser; use $() or getElementById for the page updates,
   whichever you prefer.                                                   */


// ===== Task 2 — render the menu from projects.json ========================
// ask → unwrap → use. The ask and the unwrap are done for you, as your
// model — your job is the "use", the loading message, and the .catch:

// TODO: put a short "Loading projects…" message into your projects element
// here, BEFORE the fetch — it is what the visitor sees while the data is on
// its way, and what the .catch below replaces if it never arrives.
document.getElementById("loading-message").textContent = "Loading projects...";

fetch("projects.json")
   .then(function (response) { return response.json(); })
   .then(function (data) {
      // TODO: build one menu entry per project with a template literal
      // and insert the whole list into your projects element.
      // Replace your hardcoded menu — this is the menu now.
      const projectsContainer = document.querySelector(".lab8-projects");
      const projectList = data.projects.map(project => `
         <div class="project group">
            <h2>${project.number}: ${project.name}${project.secure ? ' 🔒' : ''}</h2>
            <p>${project.description}</p>
            <a href="/${project.url}"${project.secure ? ' title="Password required"' : ''}><button>View Project</button></a>
         </div>
      `).join('');
      projectsContainer.innerHTML = projectList;
      document.getElementById("loading-message").textContent = "";
   })
   .catch(function (error) {
      // TODO: replace the loading message with a readable error — a visitor
      // staring at a blank menu has no idea whether to wait, reload, or
      // leave. console.log the error too, for you.
      document.getElementById("loading-message").textContent = "Error loading projects. Please try again later.";
      console.error("Error fetching projects.json:", error);
   });

// Reading the errors you will actually get:
//   "Unexpected token '<', "<!DOCTYPE "... is not valid JSON"
//      → your path is wrong. fetch does NOT fail on a 404; the server sent
//        an HTML "not found" page and response.json() choked on the "<".
//        Check the file name and where projects.json sits.
//   "Unexpected token } in JSON" (or similar)
//      → projects.json itself is malformed. Paste it into jsonlint.com.


// ===== Task 4 — live Troy weather on your homepage =========================
// This part belongs on your HOMEPAGE (its own small .js file is fine).
// Two chained requests, exactly like class: ask where
// (/points/42.7298,-73.6789 — Troy, NY), follow the forecast URL it
// returns, render periods[0] inline.
// See the in-class completed example for the full shape.
//
// Task 5 lives here too: hide the weather element until the data arrives,
// then fade/slide it in — and/or render periods[1-3] hidden and reveal
// them on click. jQuery or vanilla JS + CSS3, your choice.
