# INFR3120 – Web and Scripting Programming
## Assignment 3 - CRUD Application
### Christina Bheir - 100866664

## Project Description
StudyTrack is a web based assignment tracking application. The objective is to help students organize coursework, manage deadlines and monitor the progress. As a student it’s difficult to keep track of all the deadlines without an application. StudyTrack has a user-friendly interface where students can manage their assignments. StudyTrack was developed with the use of Node.js, ExpressJS, MongoDB, Mongoose, Bootstrap, customized CSS and EJS templating. 

## Project Links

### Live Application: https://infr3120-assignment-3-studytrack-1.onrender.com/
### GitHub Repository: https://github.com/cbheir/INFR3120-Assignment-3-StudyTrack.git 

## Application Design
The colour scheme of StudyTrack consists of cream, soft pink and navy blue colours. I used Bootstrap and customized CSS for the components located in public/stylesheets/style.css. The application has four pages: splash homepage, my assignments, add assignment and edit assignment.

### Splash Homepage: 
Introduces the application and explains the purpose of StudyTrack while directing users to the assignment directory through the button on the homepage.  

### My Assignments: 
Displays the assignment records in an organized table retrieved from the database. Users have access to all functions including add, edit, view and delete. 

### Add Assignment: 
Provides the form where users are able to enter the assignment name, course, due date, status and description.

### Edit Assignment: 
Allows users to modify the assignment information.

## Application Functionality 
CRUD Functionality: 
Create: Users are able to add new assignments by using the assignment form to complete and submit the assignment.
Read: Users are able to view their existing assignments from the public assignment directory.
Update: Users are able to modify any assignment information whether its the deadline, name, or completion status.
Delete: Users are able to delete assignments after the deletion confirmation. See Figure 3.

The three completion statuses on StudyTrack are: Not Started, In Progress, and Completed. See Figure 2. There is a deletion confirmation that appears once users attempt to delete an assignment in the event of accidentally deleting it. 

## Technologies Used
- Node.js
- ExpressJS
- Express Generator
- MongoDB Atlas
- Mongoose
- EJS
- Bootstrap
- CSS
- GitHub
- Render

## Database Configuration
Database: StudyTrack
Collection: assignments 

## Application Structure
MVC approach used 
- app.js: configuration of expressjs, middleware, database connectivity and app routes
- bin/www: intiialize the app server
- config/db.js: retrieves mongodb connection string from environment variable
- models/assignment.js: defines the mongoose assignment schema and model
- controllers/assignment.js: contains the logic for CRUD operations
- routes/index.js: handles homepage routing
- routes/assignments.js: handles assignment related routes
- views/index.ejs: displays splash homepage
- views/assignments.ejs: displays assignment directory 
- views/add-assignment.ejs: displays assignment creation form
- views/edit-assignment.ejs: displays assignment editing form
- views/partials/header.ejs: contains shared header and navigation
- views/partials/footer.ejs: contains shared footer
- public/stylesheets/style.css: contains project specific css styling
- package.json: defines application dependencies and startup commands
- gitignore: prevents sensitive and unnecessary files from being uploaded to GitHub
- Assignment 3 - Web and Script Programming.pdf: contains the project description, application design and supporting visuals.

## References 
- INFR3120U Lecture Slides and In Class Material
- MEAN Stack Development.pptx (mvc pattern, external middleware, rendering views, configuring view system, rendering ejs views)
- MongoDB.pptx (mongoose, connecting mongodb, user schema and model, creating new users, find(), updating and deleting)
- MongoDB Cloud Deployment.pdf
- CRUD Part 1.zip 
- In Class register.ejs and login.ejs examples 
- OpenAI was used for assistance on troubleshooting my errors 
- Bootstrap https://getbootstrap.com 