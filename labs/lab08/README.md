# Lab 08

JSON & AJAX
Data-driven pages with JSON, AJAX, and live weather.

HTML Page: [nageefrpi.eastus.cloudapp.azure.com/iit/labs/lab08/lab08.html](/iit/labs/lab08/lab08.html)

Lab 8 focuses on incorporating JavaScript's `fetch` function and AJAX to get external information and load it onto the page. It also encourages creating project management structure on GitHub, useful when collaborating with others on larger project such as open-source projects on GitHub or through workspaces that use large codebases. It instills good practice with using public APIs and not publishing API keys directly to the repository. Encourages adding manually triggered effects to the page.

For Task 3, before, to add a project to the menu, I had to edit the HTML page and add a new `<div>` for each project. Now, I can just add a new project to `projects.json` and it will automatically appear in the menu.

For Task 6, the `file://` URL scheme does not work because the browser is prohibited from reading the user's local files for security reasons. The served version can, because the files are on a public-facing server with public files. `fetch` works with other origins because we do not disallow loading resources with external origins, and the `weather.gov` origin works because it allows cross-origin requests.

Additional effects: Weather on homepage requests actual location usage and uses your real coordinates and city. The ITWS circle logo scales in on hover.
