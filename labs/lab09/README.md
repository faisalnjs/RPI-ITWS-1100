# Lab 09

PHP & MySQL
Build dynamic web application with PHP and MySQL database integration.

A prepared statement protects against SQL injection attacks. It takes in inputs and binds them to input types. This ensures that the input is treated as data and not executable code, preventing malicious users from injecting harmful SQL commands into your database queries. `$_POST` never goes into the SQL query directly, instead it is bound to a parameter in the prepared statement.

The page runs all echo statements through `h()` to convert special characters to HTML symbols. Values in the database are sanitized before being displayed.

So, sanitation is done with data going into the database through prepared statements and with data coming out of the database through `h()`.
