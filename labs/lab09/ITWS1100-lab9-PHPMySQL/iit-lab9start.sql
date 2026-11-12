-- iit-lab9start.sql - Lab 9 starter data (ITWS 1100, Fall 2026)
--
-- Creates the movies table and adds five movies.
-- Import it into YOUR iit database: phpMyAdmin > click "iit" on the left >
-- Import tab > choose this file > Import.
--
-- Use the CREATE TABLE below as your model for the actors table (Task 2).

CREATE TABLE movies (
  movieid INT UNSIGNED NOT NULL AUTO_INCREMENT,
  title VARCHAR(100) NOT NULL,
  year CHAR(4) DEFAULT NULL,
  PRIMARY KEY (movieid)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

INSERT INTO movies (movieid, title, year) VALUES
(1, 'Elizabeth', '1998'),
(2, 'Black Widow', '2021'),
(3, 'O Brother, Where Art Thou?', '2000'),
(4, 'The Lord of the Rings: The Fellowship of the Ring', '2001'),
(5, 'Up in the Air', '2009');
