// iit.js - ask before deleting.
// Any form with a data-confirm attribute asks its question first;
// choosing Cancel stops the form from submitting. The page works without
// this file too - it's a convenience, the server does the real work.
document.querySelectorAll('form[data-confirm]').forEach((form) => {
   form.addEventListener('submit', (event) => {
      if (!window.confirm(form.dataset.confirm)) {
         event.preventDefault();
      }
   });
});
