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

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($conn->connect_error) die("Connection failed: " . $conn->connect_error);

$sql = "SELECT * FROM projects";
$projects = $conn->query($sql);
?>
<!doctype html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" href="/iit/shared/itws.png" type="image/x-icon" />
  <link rel="alternate" type="application/rss+xml" title="Faisal Nageer's Labs - RPI-ITWS-1100" href="/iit/feed.xml">
  <title>Projects - RPI-ITWS-1100</title>
  <link rel="stylesheet" href="/iit/shared/styles.css" />
</head>

<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <header>
    <a href="/iit/">
      <img src="/iit/shared/itws.png" alt="RPI Logo" />
      <h1>ITWS 1100</h1>
    </a>
    <nav aria-label="Primary navigation">
      <a href="/iit/labs/" class="item">Labs</a>
      <a href="/iit/projects/" class="item">Projects</a>
      <label class="theme-toggle"><input id="theme-toggle" type="checkbox" aria-label="Use Light Mode" /> Light Mode</label>
    </nav>
  </header>
  <main id="main-content">
    <div class="group">
      <img src="/iit/shared/itws.png" alt="RPI Logo" />
      <h1>Labs</h1>
      <b>ITWS 1100</b>
    </div>
    <?php
    if ($projects->num_rows > 0) {
      echo '<div class="group">
      <div class="items">';
      while ($row = $projects->fetch_assoc()) {
        echo '<a href="/' . h($row["url"]) . '"' . (isset($row["secure"]) && $row["secure"] === "1" ? ' title="Password required"' : '') . ' class="item card">';
        echo '<span class="lab-number">Lab ' . h($row["number"]) . '</span>';
        echo '<h3 class="lab-title">' . h($row["name"]) . (isset($row["secure"]) && $row["secure"] === "1" ? ' 🔒' : '') . '</h3>';
        echo '<p class="lab-description">' . h($row["description"]) . '</p>';
        echo '</a>';
      }
      echo '</div>
    </div>';
    } else {
      echo '<p id="loading-message">No projects found.</p>';
    }
    ?>
  </main>
  <footer>
    <p>&copy; 2026 <a href="/iit/contact.xml">Faisal Nageer</a>. All rights reserved. <a href="/iit/admin">Log in</a>.</p>
  </footer>
</body>
<script src="/iit/shared/script.js"></script>

</html>