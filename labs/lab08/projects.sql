CREATE TABLE `projects` (
  `number` varchar(256) NOT NULL COMMENT 'Lab 00',
  `name` text DEFAULT NULL COMMENT 'Template Lab Folder',
  `description` text DEFAULT NULL COMMENT 'Template Lab folder structure and setup for future labs.',
  `url` text DEFAULT NULL COMMENT 'iit/labs/lab00',
  `date` text NOT NULL COMMENT '2026-12-21',
  `secure` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `projects` (`number`, `name`, `description`, `url`, `date`, `secure`) VALUES
('Lab 01', 'VM, GitHub & Azure Setup', 'Setting up Azure VM and GitHub.', 'iit/labs/lab01', '2026-09-14', 1),
('Lab 02', 'HTML Resume', 'Creating a resume with HTML and CSS.', 'iit/labs/lab02', '2026-09-17', 0),
('Lab 03', 'Personal Website', 'Restructuring the website for consistent navigation and styling.', 'iit/labs/lab03', '2026-09-21', 0),
('Lab 03b', 'Lab 3 Primer: Vibe coding', 'Using AI to make HTML and CSS modifications.', 'iit/labs/lab03b', '2026-10-01', 0),
('Lab 04', 'XML Microformats', 'Creating an RSS feed for lab assignments.', 'iit/labs/lab04', '2026-09-21', 0),
('Lab 05', 'JavaScript Form Validation', 'Using JavaScript to validate a HTML form.', 'iit/labs/lab05', '2026-10-08', 0),
('Lab 06', 'jQuery', 'Implement jQuery DOM manipulation and event handling.', 'iit/labs/lab06', '2026-10-16', 0),
('Lab 07', 'HCI & Project Mockups', 'Creating UI mockups and wireframes for group project.', 'iit/labs/lab07', '2026-11-05', 0),
('Lab 08', 'JSON & AJAX', 'Data-driven pages with JSON, AJAX, and live weather.', 'iit/labs/lab08', '2026-10-22', 0),
('Lab 09', 'PHP & MySQL', 'Build dynamic web application with PHP and MySQL database integration.', 'iit/labs/lab09', '2026-11-12', 1),
('Lab 10', 'Bringing It All Home', 'Publish the website publicly with SSL and workflows.', 'iit/labs/lab10', '2026-11-19', 0);


ALTER TABLE `projects`
  ADD UNIQUE KEY `number` (`number`) USING BTREE;
COMMIT;
