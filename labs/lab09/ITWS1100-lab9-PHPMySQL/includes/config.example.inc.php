<?php
/* config.example.inc.php - the TEMPLATE for your database settings.

   1. Copy this file to includes/config.inc.php (same folder).
   2. Fill in the MariaDB user and password you created in Task 1.

   config.inc.php holds a password, so it is listed in .gitignore and must
   NEVER be committed. Git will not copy it to your Azure VM either: create
   it there by hand (see the lab instructions). This example file has no
   real password in it, so it is safe to commit. */

define('DB_HOST', 'localhost');
define('DB_USER', 'iituser');     // the user you created for this lab
define('DB_PASS', 'change-me');   // that user's password
define('DB_NAME', 'iit');         // the database you created in Task 1
