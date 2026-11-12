<?php
/* movies.php - the MOVIES page. YOUR JOB (Task 6): finish it.

   Build it the same way index.php (actors) is built - open the two files
   side by side. The movies table (from iit-lab9start.sql) has:
      movieid  INT UNSIGNED, AUTO_INCREMENT primary key
      title    VARCHAR(100), required
      year     CHAR(4), may be empty (NULL)
   Check the field names in phpMyAdmin before you write any SQL.

   The finished page must:
     - list every movie (title and year), in a table, sorted sensibly
     - have a form to ADD a movie, with validation (title required; year
       either blank or 4 digits) and the errors shown above the form, the
       form re-filled with what the user typed
     - have a Delete button (a POST form, like the actors table) on each row
     - use a PREPARED STATEMENT for every query that includes user input
     - send every value it outputs through h()
     - redirect after every successful add or delete (POST -> redirect -> GET)

   Remove these TODO comments as you finish each part. */

require 'includes/init.inc.php';

$pageTitle = 'Movies';
$errors = [];
$title = '';
$year = '';
$movies = null;

// TODO: the feedback messages after a redirect ('added', 'deleted'),
//       picked by a key in the URL - see index.php.

if ($db) {
   try {
      if ($_SERVER['REQUEST_METHOD'] === 'POST') {
         $action = $_POST['action'] ?? '';

         if ($action === 'add') {
            // TODO: read + trim the title and year from $_POST
            // TODO: validate them, putting messages in $errors
            // TODO: if no errors: prepare an INSERT, bind_param, execute,
            //       then redirect('movies.php?msg=added');
            //       Hint: to store a blank year as NULL, bind a variable
            //       that holds null.
         } elseif ($action === 'delete') {
            // TODO: read the movieid as an integer, prepare a DELETE,
            //       bind_param('i', ...), execute, then redirect.
         }
      }

      // TODO: SELECT the movies (no user input, so query() is fine) and
      //       fetch_all(MYSQLI_ASSOC) them into $movies.
   } catch (mysqli_sql_exception $e) {
      $dbError = 'Database error: ' . $e->getMessage();
   }
}

require 'includes/head.inc.php';
?>
      <!-- TODO: the success message (if any) -->

      <section aria-labelledby="add-heading">
         <h2 id="add-heading">Add a movie</h2>
         <!-- TODO: the error list (if any), then the form:
              a labelled Title input, a labelled Year input, and a submit
              button with name="action" value="add". -->
         <p class="todo">Not built yet - this form is part of your Task 6.</p>
      </section>

      <section aria-labelledby="list-heading">
         <h2 id="list-heading">Movies</h2>
         <!-- TODO: the table of movies (or "No movies yet"), one row per
              movie, each with its own Delete form. -->
         <p class="todo">Not built yet - this list is part of your Task 6.</p>
      </section>
<?php require 'includes/foot.inc.php'; ?>
