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

   This works by adding a link before the page content visible only to screen readers and keyboard users. The main content of the page is compartmentalized and then ID-ed. The link jumps to the main content ID.

5. Add 404 error page

   Added a 404 error page to replace the default Apache 404 error page.

   A 404 error page informs users that the requested page could not be found and provides options to navigate back to the main site or search for other content. This improves user experience and helps prevent frustration when encountering broken links.

6. Add aria-label to navigation elements for improved accessibility

   Added `aria-label` attributes to navigation elements to provide descriptive labels for screen readers.

   The `aria-label` attribute provides an accessible name for elements that may not have visible text, helping users with assistive technologies understand the purpose of the navigation links.

7. Add theme toggle for Light Mode

   Added a theme toggle button to switch between light and dark modes.

   The theme toggle allows users to choose their preferred color scheme, improving accessibility and user experience.

   The theme toggle is implemented using a checkbox and CSS to switch between light and dark modes.

8. Update lab links generation

   Updated the lab links generation to use a more efficient and maintainable approach.

   This change improves the organization of the code and makes it easier to add or remove lab links in the future.

   The lab links are now generated dynamically from a list of lab slugs.

9. Update styles to add CSS variables, improve accessibility, support light/dark mode switch, improve responsiveness

   Updated the CSS styles to include CSS variables for easier theming, improved accessibility features, support for light/dark mode switching, and enhanced responsiveness for different screen sizes.

   CSS variables are used to define colors and other CSS properties, and the variables can then be reused throughout the CSS file. The setup of the CSS file was changed to use a less modern setup, which is more compatible with older browsers. The CSS was also updated to improve accessibility by ensuring sufficient color contrast and adding focus styles for interactive elements. Media queries were added to improve responsiveness, allowing the layout to adapt to different screen sizes and devices.

10. Convert labs buttons to cards using lab title and description

   Converted the lab buttons on the labs page to card elements that display the lab title and description.

   Lab items now fetch the title and description from the lab's `README.md` file and display them in a card format. This is done by fetching the file contents, splitting it by newlines, and then extracting the relevant lines. The 3rd line from the file represents the title, and the 4th line represents the description.

## Prompts

### Introduction and adding features

This prompt introduced the project and asked for specific features to be added to the website. No major issues found with the output and it was kept. I split the changes into separate commits as required after.

> This repo is my personal website for a web development course. Read \*.html files and \*.css files in the iit directory. Add the following. Keep my existing colors and content, and explain every line you changed. New pages should follow styles and page structure. Refrain from adding comments in the code.
>
> - Add a 404 page that replaces the default 404 error page
> - Ensure responsiveness
> - Ensure dark/light mode switching, add manual switch
> - Ensure accessibility for entire site

### JavaScript removal

This prompt asked for the removal of JavaScript from the website and to implement features the newly added features using only HTML and CSS. No major issues found with the output and it was kept.

> You added JS. Instead of using JS, use just HTML and CSS. This may mean that dark/light mode may not persist or save. However for Skip to main content and other JS-implemented content that may be implemented using only HTML/CSS, implement in only HTML/CSS.

### CSS repair

This prompt asked for the repair of the styles.css file, which was broken and had duplicate content. No major issues found with the output and it was kept.

> Repair styles.css. Contents broken, duplicate.

### Add Lab 03b to labs list

This prompt asked for the addition of Lab 03b to the labs list on the labs page. This changed the functionality to use an array of 100 items and go through that, but instead of that idea I switched to a manual array with lab slugs since the labs for the whole semester are known.

> The generated labs list on the labs page doesn't show Lab 03b.

## Overall experience

The AI understood the requirements and implemented the requested features effectively. It added accessibility features, a 404 error page, and a theme toggle for light/dark mode, which were all well-executed. Bad prompting led AI to include modifications using JS instead of only HTML and CSS. I learned that it is essential to validate AI output and make necessary adjustments to meet specific requirements.
