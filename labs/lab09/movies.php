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

$messages = [
   'added' => 'Movie added.',
   'deleted' => 'Movie deleted.',
];
$message = $messages[$_GET['msg'] ?? ''] ?? '';

if ($db) {
   try {
      if ($_SERVER['REQUEST_METHOD'] === 'POST') {
         $action = $_POST['action'] ?? '';

         if ($action === 'add') {
            $title = trim($_POST['title'] ?? '');
            $year = trim($_POST['year'] ?? '');

            if ($title === '') $errors['title'] = 'Title is required.';
            if ($year !== '' && !preg_match('/^\d{4}$/', $year)) $errors['year'] = 'Year must be 4 digits or empty.';

            if (empty($errors)) {
               $stmt = $db->prepare('INSERT INTO movies (title, year) VALUES (?, ?)');
               $yearParam = $year === '' ? null : (int)$year;
               $stmt->bind_param('si', $title, $yearParam);
               $stmt->execute();
               $stmt->close();
               redirect('movies.php?msg=added');
            }
         } elseif ($action === 'delete') {
            $movieid = (int)($_POST['movieid'] ?? 0);
            $stmt = $db->prepare('DELETE FROM movies WHERE movieid = ?');
            $stmt->bind_param('i', $movieid);
            $stmt->execute();
            $stmt->close();
            redirect('movies.php?msg=deleted');
         }
      }

      $result = $db->query('SELECT movieid, title, year FROM movies ORDER BY title ASC');
      $movies = $result->fetch_all(MYSQLI_ASSOC);
   } catch (mysqli_sql_exception $e) {
      $dbError = 'Database error: ' . $e->getMessage();
   }
}

require 'includes/head.inc.php';
?>
<?php if ($message !== '') { ?>
   <p class="message success" role="status"><?= h($message) ?></p>
<?php } ?>

<section aria-labelledby="add-heading">
   <h2 id="add-heading">Add a movie</h2>
   <?php if (count($errors) > 0) { ?>
      <div class="message error" role="alert">
         <p>Please correct the following:</p>
         <ul>
            <?php foreach ($errors as $error) { ?>
               <li><?= h($error) ?></li>
            <?php } ?>
         </ul>
      </div>
   <?php } ?>
   <form method="post" action="movies.php" class="add-form">
      <div class="field">
         <label for="title">Title</label>
         <input type="text" id="title" name="title" maxlength="100" required
            value="<?= h($title) ?>" <?= isset($errors['title']) ? ' aria-invalid="true"' : '' ?>>
      </div>
      <div class="field">
         <label for="year">Year</label>
         <input type="number" id="year" name="year" min="0" max="2023" placeholder="YYYY"
            value="<?= h($year) ?>" <?= isset($errors['year']) ? ' aria-invalid="true"' : '' ?>>
      </div>
      <button type="submit" name="action" value="add">Add movie</button>
   </form>
</section>

<section aria-labelledby="list-heading">
   <h2 id="list-heading">Movies</h2>
   <?php if ($movies === null) { ?>
      <p>The list can't be shown until the database problem above is fixed.</p>
   <?php } elseif (count($movies) === 0) { ?>
      <p>No movies yet - add one above.</p>
   <?php } else { ?>
      <table class="data">
         <thead>
            <tr>
               <th scope="col">Name</th>
               <th scope="col">Date of birth</th>
               <th scope="col"><span class="visually-hidden">Actions</span></th>
            </tr>
         </thead>
         <tbody>
            <?php foreach ($movies as $movie) { ?>
               <tr>
                  <td><?= h($movie['title']) ?></td>
                  <td><?= h($movie['year']) ?></td>
                  <td>
                     <form method="post" action="movies.php" data-confirm="Delete this movie? This cannot be undone.">
                        <input type="hidden" name="movieid" value="<?= h($movie['movieid']) ?>">
                        <button type="submit" name="action" value="delete" class="delete">
                           Delete<span class="visually-hidden"> <?= h($movie['title']) ?></span>
                        </button>
                     </form>
                  </td>
               </tr>
            <?php } ?>
         </tbody>
      </table>
   <?php } ?>
</section>
<?php require 'includes/foot.inc.php'; ?>