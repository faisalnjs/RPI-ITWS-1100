# Lab 03b

Lab 3 Primer: Vibe coding
Using AI to make HTML and CSS modifications.

## Enhancements made with AI

1. Add lang attribute to HTML tags

   Added `lang="en"` to the `<html>` tag to indicate that the content is in English.

   The lang attribute specifies the language of the document's content, which helps screen readers and other assistive technologies to interpret the text correctly.

2. Add doctype declaration to HTML files

   Added doctype declaration `<!doctype html>` to the starting fo each HTML file in the repo.

   The doctype declaration is used to specify the version of HTML that the document is written in. This helps ensure that the browser renders the page correctly and consistently across different browsers.

3. Move script tag into body

   Moved the `<script>` tag from outside the `<body>` to inside the `<body>` in each HTML file.

   Placing the script tag at the end of the body allows the HTML content to load first, improving page load times and ensuring that the DOM is fully loaded before any JavaScript is executed.

4. Add Skip to Main Content link

   Specified the main page content using the `<main>` tag and added a skip link to allow users to skip directly to the main content.

   A skip link is a link that allows users to skip to the main content of the page, which is useful for keyboard-only users and screen reader users. Wrapping the main content in a `<main>` tag helps identify the primary content of the page.

5. Add 404 error page

   Added a 404 error page to replace the default Apache 404 error page.

   A 404 error page informs users that the requested page could not be found and provides options to navigate back to the main site or search for other content. This improves user experience and helps prevent frustration when encountering broken links.

6. Add aria-label to navigation elements for improved accessibility

   Added `aria-label` attributes to navigation elements to provide descriptive labels for screen readers.

   The `aria-label` attribute provides an accessible name for elements that may not have visible text, helping users with assistive technologies understand the purpose of the navigation links.

7. Add theme toggle for Light Mode

   Added a theme toggle button to switch between light and dark modes.

   The theme toggle allows users to choose their preferred color scheme, improving accessibility and user experience.

8. Update lab links generation

   Updated the lab links generation to use a more efficient and maintainable approach.

   This change improves the organization of the code and makes it easier to add or remove lab links in the future.

9. Update styles to add CSS variables, improve accessibility, support light/dark mode switch, improve responsiveness

   Updated the CSS styles to include CSS variables for easier theming, improved accessibility features, support for light/dark mode switching, and enhanced responsiveness for different screen sizes.

10. Convert labs buttons to cards using lab title and description

   Converted the lab buttons on the labs page to card elements that display the lab title and description.
