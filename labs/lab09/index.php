<?php
/* index.php - the ACTORS page. This one is COMPLETE: study it, then build
   movies.php the same way.

   The page is in two halves:
     TOP    (PHP only)  handle the form, talk to the database, get the data.
     BOTTOM (HTML)      show it - every value goes through h() on the way out.
   All the logic runs BEFORE any HTML is sent, so redirect() still works.

   What the top half does, in order:
     1. POST with action=add     -> validate, INSERT, redirect back here
     2. POST with action=delete  -> DELETE, redirect back here
     3. Any request              -> SELECT the actors for the list */

require 'includes/init.inc.php';

$pageTitle = 'Actors';
$errors = [];          // validation messages, keyed by field name
$firstNames = '';      // what the user typed, to re-fill the form on errors
$lastName = '';
$dob = '';
$actors = null;        // the rows for the list (null = couldn't load them)

// Feedback after a redirect. We only ever show text WE wrote, picked by a
// key in the URL - never the raw $_GET value.
$messages = [
   'added' => 'Actor added.',
   'deleted' => 'Actor deleted.',
];
$message = $messages[$_GET['msg'] ?? ''] ?? '';

if ($db) {
   try {
      if ($_SERVER['REQUEST_METHOD'] === 'POST') {
         $action = $_POST['action'] ?? '';

         if ($action === 'add') {
            // Read and trim the input. We do NOT escape it here: the prepared
            // statement keeps it safe going IN, and h() keeps it safe going OUT.
            $firstNames = trim($_POST['firstNames'] ?? '');
            $lastName = trim($_POST['lastName'] ?? '');
            $dob = trim($_POST['dob'] ?? '');

            // Validate. Never trust the browser: required/type="date" in the
            // HTML are a convenience, these checks are the real ones.
            if ($firstNames === '') {
               $errors['firstNames'] = 'First name(s) may not be blank.';
            }
            if ($lastName === '') {
               $errors['lastName'] = 'Last name may not be blank.';
            }
            $dobDate = DateTime::createFromFormat('!Y-m-d', $dob);
            if ($dob === '') {
               $errors['dob'] = 'Date of birth may not be blank.';
            } elseif (!$dobDate || $dobDate->format('Y-m-d') !== $dob) {
               $errors['dob'] = 'Date of birth must be a real date in yyyy-mm-dd format.';
            }

            // No errors? INSERT with a prepared statement, then redirect.
            // The ? placeholders are filled in by bind_param ('sss' = three
            // strings), so the input is always data, never part of the SQL.
            if (count($errors) === 0) {
               $stmt = $db->prepare('INSERT INTO actors (first_names, last_name, dob) VALUES (?, ?, ?)');
               $stmt->bind_param('sss', $firstNames, $lastName, $dob);
               $stmt->execute();
               redirect('index.php?msg=added');
            }
            // Errors: fall through and show the form again, filled in.
         } elseif ($action === 'delete') {
            // Deletes are POSTs too (a form button, not a link): a GET must
            // never change data - browsers and crawlers follow links freely.
            $actorId = (int)($_POST['actorid'] ?? 0);   // 'i' = integer
            $stmt = $db->prepare('DELETE FROM actors WHERE actorid = ?');
            $stmt->bind_param('i', $actorId);
            $stmt->execute();
            redirect('index.php?msg=deleted');
         }
      }

      // The list. No user input in this SQL, so a plain query() is fine.
      $result = $db->query('SELECT actorid, first_names, last_name, dob FROM actors ORDER BY last_name, first_names');
      $actors = $result->fetch_all(MYSQLI_ASSOC);
   } catch (mysqli_sql_exception $e) {
      // e.g. "Table 'iit.actors' doesn't exist" until you finish Task 2.
      $dbError = 'Database error: ' . $e->getMessage();
   }
}

require 'includes/head.inc.php';
?>
<?php if ($message !== '') { ?>
      <p class="message success" role="status"><?= h($message) ?></p>
<?php } ?>

      <section aria-labelledby="add-heading">
         <h2 id="add-heading">Add an actor</h2>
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
         <form method="post" action="index.php" class="add-form">
            <div class="field">
               <label for="firstNames">First name(s)</label>
               <input type="text" id="firstNames" name="firstNames" maxlength="100" required
                  value="<?= h($firstNames) ?>"<?= isset($errors['firstNames']) ? ' aria-invalid="true"' : '' ?>>
            </div>
            <div class="field">
               <label for="lastName">Last name</label>
               <input type="text" id="lastName" name="lastName" maxlength="100" required
                  value="<?= h($lastName) ?>"<?= isset($errors['lastName']) ? ' aria-invalid="true"' : '' ?>>
            </div>
            <div class="field">
               <label for="dob">Date of birth</label>
               <input type="date" id="dob" name="dob" required aria-describedby="dob-hint"
                  value="<?= h($dob) ?>"<?= isset($errors['dob']) ? ' aria-invalid="true"' : '' ?>>
               <span id="dob-hint" class="hint">yyyy-mm-dd</span>
            </div>
            <button type="submit" name="action" value="add">Add actor</button>
         </form>
      </section>

      <section aria-labelledby="list-heading">
         <h2 id="list-heading">Actors</h2>
<?php if ($actors === null) { ?>
         <p>The list can't be shown until the database problem above is fixed.</p>
<?php } elseif (count($actors) === 0) { ?>
         <p>No actors yet - add one above.</p>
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
<?php foreach ($actors as $actor) { ?>
               <tr>
                  <td><?= h($actor['last_name']) ?>, <?= h($actor['first_names']) ?></td>
                  <td><?= h($actor['dob']) ?></td>
                  <td>
                     <form method="post" action="index.php" data-confirm="Delete this actor? This cannot be undone.">
                        <input type="hidden" name="actorid" value="<?= h($actor['actorid']) ?>">
                        <button type="submit" name="action" value="delete" class="delete">
                           Delete<span class="visually-hidden"> <?= h($actor['first_names'] . ' ' . $actor['last_name']) ?></span>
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
