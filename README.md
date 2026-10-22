# RPI-ITWS-1100

## Structure

```txt
.gitignore
index.html
README.md
classwork/
- .htaccess
- index.html
- ...
homework/
- .htaccess
- index.html
- ...
labs/
- .htaccess
- index.html
- ...
projects/
- .htaccess
- index.html
shared/
- ...
```

Locally on Windows, I use WSL to host the website, and I spoke to Professor Plotka and he said that server relative links are acceptable for this specific case.

### Classwork

`classwork/` is a folder for classwork, existing for any classwork files that need to be downloaded. This is not ignored, and is sent to the server for reference and use during the semester. It includes an `.htaccess` file that disallows access for users or the public without permission. It sits in the root because so it can be easily accessed.

### Homework

`homework/` is a folder for homework, existing for any homework assignments that need to be done and published for access through the server. This is not ignored, and is sent to the server for use during the semester. It includes an `.htaccess` file that disallows access for users or the public without permission. It sits in the root because so it can be easily accessed.

### Labs

`labs/` is a folder for labs, existing for any labs that need to be done and published for access through the server. This is not ignored, and is sent to the server for use during the semester. It includes an `.htaccess` file that disallows access for users or the public without permission. It sits in the root because so it can be easily accessed.

### Projects

`projects/` is a folder for projects, existing for any projects that need to be done and published for access through the server. This is not ignored, and is sent to the server for use during the semester. It includes an `.htaccess` file that disallows access for users or the public without permission. It sits in the root because so it can be easily accessed.

### Shared

`shared/` is used as a resource sharing folder so all classwork, homework, labs, and projects can utilize shared resources such as stylesheets, scripts, or images. It is public and not under an `.htaccess` file, accessible by any user or the public.
