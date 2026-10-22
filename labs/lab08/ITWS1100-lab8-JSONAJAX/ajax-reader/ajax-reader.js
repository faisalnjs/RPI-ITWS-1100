/* eslint-disable no-undef */
/*  ajax-reader.js — AJAX reference example: one page, four ways
    --------------------------------------------------------------
    Reads two cached feeds from this directory and renders each one
    into the page:

      flickrfeed.js    — a Flickr public photo feed (tag: astrophotography),
                         JSON, cached 2026-10-16 from
                         https://api.flickr.com/services/feeds/photos_public.gne
                         ?tags=astrophotography&format=json&nojsoncallback=1
      NYTHomePage.xml  — the NY Times homepage feed, RSS/XML,
                         cached 2026-10-16 from
                         https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml

    The same work is implemented four ways:

      1 — jQuery $.ajax; build the markup as one string, write it once
      2 — jQuery $.ajax; append one item at a time
      3 — fetch;        build the markup as one string, write it once
      4 — fetch;        append one item at a time

    Each option can also run with a per-item delay (the second button row).
    The delay makes the rendering strategy visible: the string versions show
    nothing until the whole string is written; the append versions paint one
    line at a time. The timer at the top right times every run and keeps a
    history, so all eight runs can be compared.

    Options 1–2 are how this was written in the jQuery era. Options 3–4
    are the native equivalents. Output is identical. Each version is its
    own function; runOption() holds the switch that makes the calls.

    Both script tags in ajax-reader.html carry the defer attribute: they
    execute in order after the document is parsed, so this file needs no
    ready wrapper.

    Serve this folder over http (VS Code Live Server). A file:// page
    cannot fetch — Same Origin Policy.

    MAP OF THIS FILE — MAIN first, so you can follow the page's behavior
    from the top; the machinery it uses comes after:

      1. MAIN               the only code that executes on load — wires the
                            buttons and runs option 1. Everything below is
                            definitions (function declarations are hoisted,
                            which is why MAIN can sit above them)
      2. Flickr (JSON)      flickrJqueryString / flickrJqueryAppend
                            flickrFetchString  / flickrFetchAppend
      3. NYT (XML)          nytJqueryString    / nytJqueryAppend
                            nytFetchString     / nytFetchAppend
      4. Dispatch           runOption() — the switch that calls one
                            function per feed for the chosen option
      5. Iteration helper   eachItem() — one loop used by all eight runs;
                            the delay lives here and nowhere else
      6. Timer              startTimer / stopTimer — times every run      */


// ----- Shared state ---------------------------------------------------------
// Declared before MAIN so everything exists when it runs. Each piece is
// explained in the section that uses it.
const DELAY_MS = 100;         // milliseconds between items in a delayed run
const activeIntervals = [];   // section 5 — pending delayed work, cancelable
const runTimes = {};          // section 6 — latest time per run type
let tickInterval = null;      // section 6 — the running timer's interval
let runStart = 0;             // section 6 — when the current run started


// ===== 1. MAIN ==============================================================
// These are the only statements that execute on load — everything below is
// a definition. (Function declarations are hoisted, which is why MAIN can
// sit above them.)
// Two jobs: wire both button rows to runOption, then run option 1 as the
// starting state.
//
// Code can't touch elements that don't exist yet, so setup code has to wait
// for the page to be built. The same setup, three ways — only (c) runs:

// (a) the original jQuery way — document.ready:
//
//    $(document).ready(function () {
//       document.querySelectorAll('#optionButtons button').forEach(function (button) {
//          button.addEventListener('click', function () {
//             let delay = 0;
//             if (button.dataset.delay) { delay = DELAY_MS; }
//             runOption(Number(button.dataset.option), delay);
//          });
//       });
//       runOption(1, 0);
//    });

// (b) the jQuery shorthand — identical behavior, shorter spelling:
//
//    $(function () {
//       document.querySelectorAll('#optionButtons button').forEach(function (button) {
//          button.addEventListener('click', function () {
//             let delay = 0;
//             if (button.dataset.delay) { delay = DELAY_MS; }
//             runOption(Number(button.dataset.option), delay);
//          });
//       });
//       runOption(1, 0);
//    });

// (c) the modern native way — no wrapper at all. Our script tag carries
//     defer, so this file already runs after the document is parsed:

document.querySelectorAll('#optionButtons button').forEach(function (button) {
   button.addEventListener('click', function () {
      let delay = 0;
      if (button.dataset.delay) { delay = DELAY_MS; }
      runOption(Number(button.dataset.option), delay);
   });
});

runOption(1, 0);


// ===== 2. The Flickr feed (JSON) — four functions, one per option ===========
// Shape of the data: { items: [ { title, link, media: { m: imageUrl } } ] }
// Every function takes (delay, done): delay is passed to eachItem; done is
// called once its rendering is complete, so the timer can stop.

// Option 1 — jQuery $.ajax; build the whole list as one string, write it
// once. dataType 'json' parses the body before the success callback runs,
// so responseData is already an object. Nothing appears on the page until
// the final .html() call.
function flickrJqueryString(delay, done) {
   $.ajax({
      type: 'GET',
      url: 'flickrfeed.js',
      dataType: 'json',
      success: function (responseData) {
         let output = '<p>Flickr Feed</p><ul>';
         eachItem(responseData.items, delay, function (item) {
            output += '<li><a href="' + item.link + '" target="_blank">';
            output += '<img title="' + item.title + '" src="' + item.media.m + '" alt="' + item.title + '" />';
            output += '</a></li>';
         }, function () {
            output += '</ul>';
            $('#flickrOutput').html(output);
            done();
         });
      },
      error: function (msg) { handleError(msg); done(); }
   });
}

// Option 2 — same request; appends each item to the div as it is built, so
// the page paints as the loop runs.
function flickrJqueryAppend(delay, done) {
   $.ajax({
      type: 'GET',
      url: 'flickrfeed.js',
      dataType: 'json',
      success: function (responseData) {
         $('#flickrOutput').append('<p>Flickr Feed</p>');
         eachItem(responseData.items, delay, function (item) {
            $('#flickrOutput').append(
               '<li><a href="' + item.link + '" target="_blank">' +
               '<img title="' + item.title + '" src="' + item.media.m + '" alt="' + item.title + '" />' +
               '</a></li>');
         }, done);
      },
      error: function (msg) { handleError(msg); done(); }
   });
}

// Option 3 — fetch; build the whole list as one string, write it once.
// fetch performs the GET and returns immediately. response.json() reads
// and parses the body; the second .then receives the object.
// The markup here is built by CONCATENATION ('text' + value + 'text') —
// option 4 builds the same markup with template literals. Two spellings,
// same string.
function flickrFetchString(delay, done) {
   fetch('flickrfeed.js')
      .then(function (response) { return response.json(); })
      .then(function (data) {
         let output = '<p>Flickr Feed</p><ul>';
         eachItem(data.items, delay, function (item) {
            output += '<li><a href="' + item.link + '" target="_blank">';
            output += '<img title="' + item.title + '" src="' + item.media.m + '" alt="' + item.title + '" />';
            output += '</a></li>';
         }, function () {
            output += '</ul>';
            document.getElementById('flickrOutput').innerHTML = output;
            done();
         });
      })
      .catch(function (error) {
         // Runs if the request or the parse fails.
         document.getElementById('flickrOutput').textContent = 'Could not load the feed: ' + error;
         done();
      });
}

// Option 4 — same fetch; appends each item as it is built. innerHTML +=
// adds to what is already there, so the page paints as the loop runs.
// The markup here is built with a TEMPLATE LITERAL (backticks, ${value}) —
// the same string option 3 builds by concatenation. A template literal can
// also span lines, so one statement holds the whole item.
function flickrFetchAppend(delay, done) {
   fetch('flickrfeed.js')
      .then(function (response) { return response.json(); })
      .then(function (data) {
         const out = document.getElementById('flickrOutput');
         out.innerHTML = '<p>Flickr Feed</p>';
         eachItem(data.items, delay, function (item) {
            out.innerHTML += `<li><a href="${item.link}" target="_blank">
                  <img title="${item.title}" src="${item.media.m}" alt="${item.title}" />
               </a></li>`;
         }, done);
      })
      .catch(function (error) {
         document.getElementById('flickrOutput').textContent = 'Could not load the feed: ' + error;
         done();
      });
}


// ===== 3. The NYT feed (XML) — four functions, one per option ===============
// RSS shape: <rss><channel><item><title/><link/><pubDate/></item>…
// XML is not JSON — it has to be parsed into a tree before it can be
// queried. jQuery does this via dataType 'xml'; fetch uses DOMParser.

// Option 1 — jQuery $.ajax; dataType 'xml' parses the body into an XML
// document. $() wraps it, and find()/text() walk the feed the same way
// they walk the page.
function nytJqueryString(delay, done) {
   $.ajax({
      type: 'GET',
      url: 'NYTHomePage.xml',
      dataType: 'xml',
      success: function (responseData) {
         let output = '<p>Times Feed</p><ul>';
         eachItem($(responseData).find('item').toArray(), delay, function (item) {
            output += '<li><a href="' + $(item).find('link').text() + '" target="_blank">';
            output += $(item).find('title').text();
            output += '</a>';
            output += '<div class="date">' + $(item).find('pubDate').text() + '</div><br /></li>';
         }, function () {
            output += '</ul>';
            $('#nytOutput').html(output);
            done();
         });
      },
      error: function (msg) { handleError(msg); done(); }
   });
}

// Option 2 — append-per-item version of the same request.
function nytJqueryAppend(delay, done) {
   $.ajax({
      type: 'GET',
      url: 'NYTHomePage.xml',
      dataType: 'xml',
      success: function (responseData) {
         $('#nytOutput').append('<p>Times Feed</p>');
         eachItem($(responseData).find('item').toArray(), delay, function (item) {
            $('#nytOutput').append(
               '<li><a href="' + $(item).find('link').text() + '" target="_blank">' +
               $(item).find('title').text() + '</a><br />' +
               '<span class="smaller">' + $(item).find('pubDate').text() + '</span><br /></li>');
         }, done);
      },
      error: function (msg) { handleError(msg); done(); }
   });
}

// Option 3 — fetch has no XML unwrap. response.text() hands back the raw
// string; DOMParser turns it into a document; querySelectorAll and
// textContent take it from there. Markup by concatenation, like option 3
// above.
function nytFetchString(delay, done) {
   fetch('NYTHomePage.xml')
      .then(function (response) { return response.text(); })
      .then(function (text) {
         const feed = new DOMParser().parseFromString(text, 'application/xml');
         let output = '<p>Times Feed</p><ul>';
         eachItem(feed.querySelectorAll('item'), delay, function (item) {
            const link = item.querySelector('link').textContent;
            const title = item.querySelector('title').textContent;
            const pubDate = item.querySelector('pubDate').textContent;
            output += '<li><a href="' + link + '" target="_blank">' + title + '</a>';
            output += '<div class="date">' + pubDate + '</div><br /></li>';
         }, function () {
            output += '</ul>';
            document.getElementById('nytOutput').innerHTML = output;
            done();
         });
      })
      .catch(function (error) {
         document.getElementById('nytOutput').textContent = 'Could not load the feed: ' + error;
         done();
      });
}

// Option 4 — append-per-item version: same text → DOMParser → query
// pipeline. Markup with a template literal, like option 4 above.
function nytFetchAppend(delay, done) {
   fetch('NYTHomePage.xml')
      .then(function (response) { return response.text(); })
      .then(function (text) {
         const feed = new DOMParser().parseFromString(text, 'application/xml');
         const out = document.getElementById('nytOutput');
         out.innerHTML = '<p>Times Feed</p>';
         eachItem(feed.querySelectorAll('item'), delay, function (item) {
            const link = item.querySelector('link').textContent;
            const title = item.querySelector('title').textContent;
            const pubDate = item.querySelector('pubDate').textContent;
            out.innerHTML += `<li><a href="${link}" target="_blank">${title}</a><br />
                  <span class="smaller">${pubDate}</span><br /></li>`;
         }, done);
      })
      .catch(function (error) {
         document.getElementById('nytOutput').textContent = 'Could not load the feed: ' + error;
         done();
      });
}


// ===== 4. Dispatch ==========================================================
// The eight ways, by the numbers:
//
//    option | asks with     | renders by                      | builds markup with
//    -------+---------------+---------------------------------+--------------------
//      1    | jQuery $.ajax | build one string, write it once | concatenation (+)
//      2    | jQuery $.ajax | append each item as it is built | concatenation (+)
//      3    | fetch         | build one string, write it once | concatenation (+)
//      4    | fetch         | append each item as it is built | template literals `${…}`
//
//    Every option runs BOTH feeds (Flickr JSON + NYT XML). The second
//    button row runs the same option with a DELAY_MS pause per item —
//    slow motion, so the rendering strategy is visible. 4 options,
//    with and without delay: the eight ways.
//
// runOption shows the option's description, clears both output areas,
// starts the timer, then runs the selected version of each feed. The timer
// stops when both feeds have called done().
function runOption(option, delay) {
   cancelPendingWork();

   // One description per option, shown under the buttons when it runs.
   const optionDescriptions = {
      1: 'Option 1 — jQuery $.ajax. dataType parses the body (json / xml) before the success callback runs; the markup is built as one string and written once with .html().',
      2: 'Option 2 — jQuery $.ajax. Same requests; each item is appended with .append() as it is built.',
      3: 'Option 3 — fetch. response.json() unwraps the JSON; the XML arrives as text and DOMParser builds the tree. The markup is built as one string — by concatenation (+) — and written once with innerHTML.',
      4: 'Option 4 — fetch. Same requests; each item is appended with innerHTML += as it is built — the markup is a template literal (`${…}`).'
   };

   let description = optionDescriptions[option] || 'Pick an option: 1, 2, 3, or 4.';
   if (delay && optionDescriptions[option]) {
      if (option === 1 || option === 3) {
         description += ` Running with a ${DELAY_MS} ms delay per item — the page stays blank until the whole string is written.`;
      } else {
         description += ` Running with a ${DELAY_MS} ms delay per item — watch it paint one line at a time.`;
      }
   }
   document.getElementById('optionDescription').textContent = description;

   document.getElementById('flickrOutput').innerHTML = '';
   document.getElementById('nytOutput').innerHTML = '';
   if (!optionDescriptions[option]) { return; }

   const label = delay ? option + ' + delay' : String(option);
   startTimer(label);

   // Both feeds run; the timer stops when the second one finishes.
   let pending = 2;
   function done() {
      pending -= 1;
      if (pending === 0) { stopTimer(label); }
   }

   switch (option) {
      case 1:
         flickrJqueryString(delay, done);
         nytJqueryString(delay, done);
         break;
      case 2:
         flickrJqueryAppend(delay, done);
         nytJqueryAppend(delay, done);
         break;
      case 3:
         flickrFetchString(delay, done);
         nytFetchString(delay, done);
         break;
      case 4:
         flickrFetchAppend(delay, done);
         nytFetchAppend(delay, done);
         break;
   }
}

// Error handler for the jQuery options. The fetch options write their
// error into the output div instead.
function handleError(msg) {
   alert('There was a problem: ' + msg.status + ' ' + msg.statusText);
}


// ===== 5. Iteration helper ==================================================
// Calls renderItem(item) for each item, then done(). With delay 0 this is a
// plain loop. With a delay it processes one item every `delay` ms — that is
// the only difference between a normal run and a delayed run.
// Intervals are tracked (in activeIntervals, declared at the top) so a new
// run can cancel a delayed run in progress.
function eachItem(items, delay, renderItem, done) {
   if (!delay) {
      items.forEach(renderItem);
      done();
      return;
   }
   let i = 0;
   const timer = setInterval(function () {
      renderItem(items[i]);
      i += 1;
      if (i >= items.length) {
         clearInterval(timer);
         done();
      }
   }, delay);
   activeIntervals.push(timer);
}

function cancelPendingWork() {
   while (activeIntervals.length > 0) {
      clearInterval(activeIntervals.pop());
   }
}


// ===== 6. Timer =============================================================
// Times every run and keeps the latest time per run type (in runTimes,
// declared at the top), so the eight ways — four options, with and without
// delay — can be compared side by side.
function startTimer(label) {
   if (tickInterval) { clearInterval(tickInterval); }
   runStart = Date.now();
   document.getElementById('timerLabel').textContent = label;
   tickInterval = setInterval(function () {
      document.getElementById('timerValue').textContent =
         ((Date.now() - runStart) / 1000).toFixed(2) + ' s';
   }, 50);
}

function stopTimer(label) {
   clearInterval(tickInterval);
   tickInterval = null;
   const seconds = (Date.now() - runStart) / 1000;
   document.getElementById('timerValue').textContent = seconds.toFixed(2) + ' s';
   runTimes[label] = seconds;

   // Rewrite the history list in a fixed order.
   const order = ['1', '1 + delay', '2', '2 + delay', '3', '3 + delay', '4', '4 + delay'];
   let html = '';
   order.forEach(function (key) {
      if (runTimes[key] !== undefined) {
         html += `<li>${key}: ${runTimes[key].toFixed(2)} s</li>`;
      }
   });
   document.getElementById('timerHistory').innerHTML = html;
}
