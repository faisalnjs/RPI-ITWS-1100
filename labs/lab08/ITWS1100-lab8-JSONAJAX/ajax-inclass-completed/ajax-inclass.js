/*  ajax-inclass.js — Jill's Book Club (In-Class AJAX) — SOLUTION
    ---------------------------------------------------------------
    The completed file, one section per request from Jill. Serve the folder
    (VS Code Live Server) — fetching from a double-clicked file:// page is
    blocked, and that fact is one of the lecture's slides. The weather
    section calls api.weather.gov live, so you also need internet.

    No library this week — native JavaScript and fetch(). The script tag
    sits at the END of the body, so the page is already built when we run.

    The pattern for everything here:  ask → unwrap → use.              */


// ===== Request #6: "one list, one file, no retyping" =====
document.getElementById("loadBooks").addEventListener("click", function () {
   fetch("books.json")
      .then(function (response) { return response.json(); })
      .then(function (data) {
         let items = "";
         data.books.forEach(function (book) {
            items += `<li>${book.title} — ${book.author}</li>`;
         });
         document.getElementById("list").innerHTML = items;
         document.getElementById("output").textContent =
            `The club list: ${data.books.length} books, zero retyping`;
      });
});


// ===== Request #7: "club news, the grown-up way" =====
// fetch hands us the feed as TEXT; DOMParser turns it into a tree, and the
// same selectors we use on the page walk the feed — one skill, two trees.
document.getElementById("loadFeed").addEventListener("click", function () {
   fetch("feed.xml")
      .then(function (response) { return response.text(); })
      .then(function (text) {
         const feed = new DOMParser().parseFromString(text, "application/xml");
         let items = "";
         feed.querySelectorAll("item > title").forEach(function (title) {
            items += `<li>${title.textContent}</li>`;
         });
         document.getElementById("list").innerHTML = items;
         document.getElementById("output").textContent = "Club news, straight from the feed:";
      });
});


// ===== Request #8: "porch or living room?" =====
// Two chained requests: ask where → unwrap → ask for THAT forecast →
// unwrap → render. Returning a fetch inside a .then keeps the pipeline
// going. Try your own coordinates when you get home.
document.getElementById("getWeather").addEventListener("click", function () {
   fetch("https://api.weather.gov/points/42.7298,-73.6789")
      .then(function (response) { return response.json(); })
      .then(function (data) { return fetch(data.properties.forecast); })
      .then(function (response) { return response.json(); })
      .then(function (data) {
         const now = data.properties.periods[0];
         document.getElementById("output").innerHTML =
            `<b>${now.name}:</b> ${now.temperature}°${now.temperatureUnit} — ${now.shortForecast}`;

         let items = "";
         data.properties.periods.slice(1, 5).forEach(function (p) {
            items += `<li><b>${p.name}:</b> ${p.shortForecast}</li>`;
         });
         document.getElementById("list").innerHTML = items;
      });
});
