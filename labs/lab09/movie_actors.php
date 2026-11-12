<?php

require 'includes/init.inc.php';

$pageTitle = 'Movie Actors';
$errors = [];
$title = '';
$year = '';
$movie_actors = null;

if ($db) {
   try {
      $result = $db->query('SELECT movies.movieid, movies.title, movies.year, actors.first_names, actors.last_name FROM movies LEFT JOIN movie_actors ON movies.movieid = movie_actors.movieid LEFT JOIN actors ON movie_actors.actorid = actors.actorid ORDER BY movies.title ASC, actors.first_names ASC, actors.last_name ASC');
      $movie_actors = $result->fetch_all(MYSQLI_ASSOC);
   } catch (mysqli_sql_exception $e) {
      $dbError = 'Database error: ' . $e->getMessage();
   }
}

require 'includes/head.inc.php';
?>

<section aria-labelledby="list-heading">
   <h2 id="list-heading">Movies</h2>
   <?php if ($movie_actors === null) { ?>
      <p>The list can't be shown until the database problem above is fixed.</p>
   <?php } elseif (count($movie_actors) === 0) { ?>
      <p>No movies yet - add one <a href="movies.php">here</a>.</p>
   <?php } else { ?>
      <table class="data">
         <thead>
            <tr>
               <th scope="col">Title</th>
               <th scope="col">Actors</th>
            </tr>
         </thead>
         <tbody>
            <?php $movies_seen = [];
            foreach ($movie_actors as $movie) {
               if (in_array($movie['movieid'], $movies_seen)) continue;
               $movies_seen[] = $movie['movieid'];
               $actors = [];
               foreach ($movie_actors as $actor) {
                  if ($actor['movieid'] === $movie['movieid'] && ($actor['first_names'] !== null || $actor['last_name'] !== null)) $actors[] = h($actor['first_names'] . ' ' . $actor['last_name']);
               }; ?>
               <tr>
                  <td><?= h($movie['title']) ?></td>
                  <td><?= count($actors) > 0 ? h(implode(', ', $actors)) : '-' ?></td>
               </tr>
            <?php } ?>
         </tbody>
      </table>
   <?php } ?>
</section>
<?php require 'includes/foot.inc.php'; ?>