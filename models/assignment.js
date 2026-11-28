/* 
Reference: 
INFR3120U Lecture Slides and In Class Material
- MongoDB.pptx
- applied the knowledge from these lecture slides to help with the user schema
- used for model, adapted it to studytrack model 
*/

// import mongoose
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// define assignment schema 
const AssignmentSchema = new Schema({
    name: String,
    course: String,
    dueDate: String,
    status: String,
    description: String
});

// register assignment model
mongoose.model('Assignment', AssignmentSchema);