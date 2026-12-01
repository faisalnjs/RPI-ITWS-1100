<?php
$configFile = '../includes/config.inc.php';
if (!file_exists($configFile)) {
   http_response_code(500);
   exit('Missing includes/config.inc.php.');
}
require $configFile;

function h($value)
{
   return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

$errors = [];
$number = '';
$name = '';
$description = '';
$url = '';
$date = '';
$secure = '0';
$projects = null;
$dbError = '';
$messages = [
   'added' => 'Project added.',
   'deleted' => 'Project deleted.',
];
$message = $messages[$_GET['msg'] ?? ''] ?? '';

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
try {
   $db = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
   $db->set_charset('utf8mb4');
   if ($_SERVER['REQUEST_METHOD'] === 'POST') {
      $action = $_POST['action'] ?? '';
      if ($action === 'add') {
         $number = trim($_POST['number'] ?? '');
         $name = trim($_POST['name'] ?? '');
         $description = trim($_POST['description'] ?? '');
         $url = trim($_POST['url'] ?? '');
         $date = trim($_POST['date'] ?? '');
         $secure = isset($_POST['secure']) ? (string) $_POST['secure'] : '0';

         if ($number === '') {
            $errors['number'] = 'Project number may not be blank.';
         } elseif (strlen($number) > 256) {
            $errors['number'] = 'Project number must be 256 characters or fewer.';
         }
         if ($name === '') $errors['name'] = 'Project name may not be blank.';
         if ($description === '') $errors['description'] = 'Description may not be blank.';
         if ($url === '') $errors['url'] = 'Project path may not be blank.';
         $dateValue = DateTime::createFromFormat('!Y-m-d', $date);
         if ($date === '') {
            $errors['date'] = 'Project date may not be blank.';
         } elseif (!$dateValue || $dateValue->format('Y-m-d') !== $date) {
            $errors['date'] = 'Enter a real date in yyyy-mm-dd format.';
         }
         if (!in_array($secure, ['0', '1'], true)) {
            $errors['secure'] = 'Choose a valid security setting.';
            $secure = '0';
         }

         if (count($errors) === 0) {
            try {
               $secureValue = (int) $secure;
               $stmt = $db->prepare('INSERT INTO projects (`number`, `name`, description, url, `date`, secure) VALUES (?, ?, ?, ?, ?, ?)');
               $stmt->bind_param('sssssi', $number, $name, $description, $url, $date, $secureValue);
               $stmt->execute();
               header('Location: index.php?msg=added');
               exit;
            } catch (mysqli_sql_exception $e) {
               if ($e->getCode() === 1062) {
                  $errors['number'] = 'A project with this number already exists.';
               } else {
                  throw $e;
               }
            }
         }
      } elseif ($action === 'delete') {
         $projectNumber = trim($_POST['number'] ?? '');
         if ($projectNumber !== '') {
            $stmt = $db->prepare('DELETE FROM projects WHERE `number` = ?');
            $stmt->bind_param('s', $projectNumber);
            $stmt->execute();
         }
         header('Location: index.php?msg=deleted');
         exit;
      }
   }

   $result = $db->query('SELECT `number`, `name`, description, url, `date`, secure FROM projects ORDER BY `date` DESC, `number`');
   $projects = $result->fetch_all(MYSQLI_ASSOC);
} catch (mysqli_sql_exception $e) {
   $dbError = 'Database error: ' . $e->getMessage();
}
?>
<!doctype html>
<html lang="en">

<head>
   <meta charset="UTF-8">
   <meta name="viewport" content="width=device-width, initial-scale=1">
   <title>Project Admin - ITWS 1100</title>
   <link rel="stylesheet" href="/iit/shared/styles.css">
</head>

<body>
   <a class="skip-link" href="#main-content">Skip to main content</a>
   <header>
      <a href="/iit/">
         <img src="/iit/shared/itws.png" alt="RPI Logo">
         <h1>ITWS 1100</h1>
      </a>
      <nav aria-label="Primary navigation">
         <a href="/iit/labs/" class="item">Labs</a>
         <a href="/iit/projects/" class="item">Projects</a>
         <label class="theme-toggle"><input id="theme-toggle" type="checkbox" aria-label="Use Light Mode"> Light Mode</label>
      </nav>
   </header>

   <main id="main-content">
      <div class="group">
         <img src="/iit/shared/itws.png" alt="RPI Logo" />
         <h1>Project Admin</h1>
         <b>ITWS 1100</b>
      </div>
      <?php if ($message !== '') { ?>
         <p role="status"><?= h($message) ?></p>
      <?php } ?>
      <?php if ($dbError !== '') { ?>
         <p role="alert"><?= h($dbError) ?></p>
      <?php } ?>

      <section aria-labelledby="add-heading">
         <h2 id="add-heading">Add a project</h2>
         <?php if (count($errors) > 0) { ?>
            <div role="alert">
               <p>Please correct the following:</p>
               <ul>
                  <?php foreach ($errors as $error) { ?>
                     <li><?= h($error) ?></li>
                  <?php } ?>
               </ul>
            </div>
         <?php } ?>
         <form method="post" action="index.php">
            <p>
               <label for="number">Project number</label><br>
               <input type="text" id="number" name="number" maxlength="256" required value="<?= h($number) ?>" <?= isset($errors['number']) ? ' aria-invalid="true"' : '' ?>>
            </p>
            <p>
               <label for="name">Project name</label><br>
               <input type="text" id="name" name="name" required value="<?= h($name) ?>" <?= isset($errors['name']) ? ' aria-invalid="true"' : '' ?>>
            </p>
            <p>
               <label for="description">Description</label><br>
               <textarea id="description" name="description" required<?= isset($errors['description']) ? ' aria-invalid="true"' : '' ?>><?= h($description) ?></textarea>
            </p>
            <p>
               <label for="url">Project path</label><br>
               <input type="text" id="url" name="url" required value="<?= h($url) ?>" <?= isset($errors['url']) ? ' aria-invalid="true"' : '' ?>>
            </p>
            <p>
               <label for="date">Project date</label><br>
               <input type="date" id="date" name="date" required value="<?= h($date) ?>" <?= isset($errors['date']) ? ' aria-invalid="true"' : '' ?>>
            </p>
            <p>
               <label><input type="checkbox" name="secure" value="1" <?= $secure === '1' ? ' checked' : '' ?>> Password protected</label>
            </p>
            <button type="submit" name="action" value="add">Add project</button>
         </form>
      </section>

      <section aria-labelledby="projects-heading">
         <h2 id="projects-heading">Projects</h2>
         <?php if ($projects === null) { ?>
            <p>The project list is unavailable until the database problem is fixed.</p>
         <?php } elseif (count($projects) === 0) { ?>
            <p>No projects found.</p>
         <?php } else { ?>
            <table>
               <thead>
                  <tr>
                     <th scope="col">Project</th>
                     <th scope="col">Description</th>
                     <th scope="col">Path</th>
                     <th scope="col">Date</th>
                     <th scope="col">Secure</th>
                     <th scope="col"><span class="visually-hidden">Actions</span></th>
                  </tr>
               </thead>
               <tbody>
                  <?php foreach ($projects as $project) { ?>
                     <tr>
                        <td><?= h($project['number']) ?>: <?= h($project['name']) ?></td>
                        <td><?= h($project['description']) ?></td>
                        <td><?= h($project['url']) ?></td>
                        <td><?= h($project['date']) ?></td>
                        <td><?= (int) $project['secure'] === 1 ? '🔒' : '' ?></td>
                        <td>
                           <form method="post" action="index.php">
                              <input type="hidden" name="number" value="<?= h($project['number']) ?>">
                              <button type="submit" name="action" value="delete">Delete</button>
                           </form>
                        </td>
                     </tr>
                  <?php } ?>
               </tbody>
            </table>
         <?php } ?>
      </section>
   </main>
   <footer>
      <p>&copy; 2026 <a href="/iit/contact.xml">Faisal Nageer</a>. All rights reserved. <a href="/iit/admin">Log in</a>.</p>
   </footer>
   <script src="/iit/shared/script.js"></script>
</body>

</html>