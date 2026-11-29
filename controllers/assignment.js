/* 
Reference: 
INFR3120U Lecture Slides and In Class Material
- MongoDB.pptx 
- MEAN stack development.pptx
- used for studytrack model and adaption for mongoose
*/

// retrieve registered assignment model
const Assignment = require('mongoose').model('Assignment');

// retrieve all assignments from mongodb
exports.list = async function(req, res, next) {
    try {
        const assignments = await Assignment.find({});

        // render assignment listing page
        res.render('assignments', {
            title: 'My Assignments',
            assignments: assignments
        });
    } catch (err) {
        // to pass database errors for express errorr handler
        return next(err)
    }
};