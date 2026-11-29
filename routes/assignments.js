/* 
Reference: 
INFR3120U Lecture Slides and In Class Material
- express generator routing structure
- mongodb.pptx - find()
- MEAN stack development.pptx - mvc pattern
*/

// import express
var express = require('express')

// create express router
var router = express.Router();

// import assignment controller
const assignmentController = require('../controllers/assignment');

// GET route, display all assignments
router.get('/', assignmentController.list);

// GET route to display assignment creation form
router.get('/add', assignmentController.displayAdd);

// POST route to save new assignment
router.post('/add', assignmentController.create);

// display edit assignment form
router.get('/edit/:id', assignmentController.displayEdit);

// submit updated assignment info
router.post('/edit/:id', assignmentController.update);

// POST route to delete assignment
router.post('/delete/:id', assignmentController.delete);

// export router
module.exports = router;