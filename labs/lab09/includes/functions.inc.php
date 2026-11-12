<?php
/* functions.inc.php - small helpers shared by every page. */

/* Escape a value for safe output in HTML (element text OR an attribute).
   Use it on EVERYTHING you echo that came from the user or the database:
   it turns < > & " ' into entities, so data can never become markup. */
function h($text) {
   return htmlspecialchars((string) $text, ENT_QUOTES, 'UTF-8');
}

/* Send the browser to another page and stop.
   This is the "redirect" in POST -> redirect -> GET: after a form changes
   the database, we send the browser to a fresh GET of the page, so Reload
   can't submit the form a second time. */
function redirect($url) {
   header('Location: ' . $url);
   exit;
}

/* Build the tab menu. To add a tab, add a line to $menu (file => label).
   The tab for the page we are on gets aria-current="page" (styled in CSS). */
function buildMenu() {
   $menu = [
      'index.php' => 'Actors',
      'movies.php' => 'Movies',
      'movie_actors.php' => 'Movie Actors',
   ];
   $current = basename($_SERVER['SCRIPT_NAME']);

   $out = '<ul class="menu">';
   foreach ($menu as $file => $label) {
      $currentAttr = ($file === $current) ? ' aria-current="page"' : '';
      $out .= '<li><a href="' . h($file) . '"' . $currentAttr . '>' . h($label) . '</a></li>';
   }
   $out .= '</ul>';
   return $out;
}
