<?php
/* head.inc.php - the top of every page: <head>, the header with the tab
   menu, and the opening of <main>. Set $pageTitle before including it. */
?>
<!DOCTYPE html>
<html lang="en">

<head>
   <meta charset="UTF-8">
   <meta name="viewport" content="width=device-width, initial-scale=1">
   <title><?= h($pageTitle) ?> - PHP &amp; MySQL - ITWS</title>
   <link rel="stylesheet" href="resources/iit.css">
   <script src="resources/iit.js" defer></script>
</head>

<body>
   <header class="site-header">
      <p class="site-title">PHP &amp; MySQL</p>
<?php require __DIR__ . '/menu.inc.php'; ?>
   </header>

   <main id="content">
      <h1><?= h($pageTitle) ?></h1>
<?php if ($dbError !== '') { ?>
      <div class="message error" role="alert">
         <p><?= h($dbError) ?></p>
      </div>
<?php } ?>
