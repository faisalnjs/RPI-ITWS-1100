/* Lab 6 JavaScript — Fall 2026
   ------------------------------
   All of this lab's code lives inside the ready wrapper below — it waits
   until the page is built, then runs (remember why the script tags sit at
   the bottom?).

   Rules:
     - NO alert() — output goes on the page, or to the
       console
     - no onclick= attributes, or other JavaScript  in the HTML 

   Task 6's "Load my list" needs the page served over http (VS Code Live
   Server locally; your deployed site counts) — fetching from a
   double-clicked file:// page is blocked. 
   */

$(function () {
   // ===== The model — a wired button (this one is done for you) 
   $("#labButton").on("click", function () {
      $("#labOutput")
         .html("You clicked the lab button — <b>jQuery is wired up</b>")
         .css("color", "#00539c");
   });

   // ===== Task 1 — your name ==============================================
   // When the myName is clicked: put YOUR name into the element,
   // make it small-caps, a color that is not blue or black, and 200% size.
   // CHAIN your actions
   $(".myName").on("click", function () {
      $(this)
         .html("Faisal")
         .css({
            "font-variant": "small-caps",
            "color": "#ff5733",
            "font-size": "200%"
         });
   });

   // ===== Task 2 — cross items off ========================================
   // When a list item is clicked, toggle the .read class on THAT item
   // which keyword names "the element that fired"?
   // $("#labList li").on("click", function () {
   //    $(this).toggleClass("read");
   // });

   // ===== Task 3 — add an item ============================================
   // The "Add a list item" button appends a new <li> to the END of the
   // list. Number it: count the items already there
   // maybe use the jQuery length method?
   $("#addItem").on("click", function () {
      $("#labList").append(`<li>List item ${$("#labList li").length + 1}</li>`);
   });

   // ===== Task 4 — click it ===============================================
   // Click your NEW item. Does it cross off? In your README, explain what happened and why. Then FIX it the way we did in class (listen on the parent, filter at click time). Comment out your Task 2 version — don't delete it; the progression should be visible.
   $("#labList").on("click", "li", function () {
      $(this).toggleClass("read");
   });

   // ===== Task 5 — toggle the text ========================================
   // The "Toggle the text" button toggles the whole #textBlock over
   // 1 second. Add console.log("finished changing?") right AFTER the toggle
   // call, and a callback that logs "finished changing!" when the toggle
   // lands. In your README: explain why the ? always prints first.
   $("#toggleText").on("click", function () {
      $("#textBlock").toggle(1000, function () {
         console.log("finished changing!");
      });
      console.log("finished changing?");
   });

   // ===== Task 6 — your list, from JSON ===================================
   // Make a file named mylist.json next to this one: an object holding an
   // array of at least FOUR objects with at least TWO properties each (see
   // mylist-sample.json for the shape — but make the content YOURS:
   // favorite games, movies, teams, whatever). The "Load my list" button
   // fetches it with $.getJSON and renders it into #labList with a template
   // literal — .empty() the list first.
   $("#loadList").on("click", function () {
      $.getJSON("mylist.json", function (data) {
         $("#labList").empty();
         data.array.forEach(function (item) {
            const key = Object.keys(item)[0];
            const value = item[key];
            $("#labList").append(`<li>${key}: ${value}</li>`);
         });
      });
   });
});
