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

// display assignment creation form
exports.displayAdd = function(req, res, next) {
    res.render('add-assignment', {
        title: 'Add Assignment'
    });
};

// create, save new assignment

exports.create = async function(req, res, next) {
    try {
        const assignment = new Assignment(req.body);

        // save assignment to mongodb
        await assignment.save();
        res.redirect('/assignments');

    } catch (err) {
        return next(err);
    }
};

// display edit feature
exports.displayEdit = async function(req, res, next) {
    try {
        // retrieve assignment using unique id
        const assignment = await Assignment.findOne({
            _id: req.params.id
        });

        if (!assignment) {
            return res.status(404).send('Assignment not found');
        }

        // render edit form
        res.render('edit-assignment', {
            title: 'Edit Assignment',
            assignment: assignment
        });
    } catch (err) {
        return next(err);
    }
};

// update existing assignment
exports.update = async function(req, res, next) {
    try {
        const assignment = await Assignment.findOne({
            _id: req.params.id
        });

        if (!assignment) {
            return res.status(404).send('Assignment not found');
    }

    // update assignment fields
    assignment.name = req.body.name;
    assignment.course = req.body.course;
    assignment.dueDate = req.body.dueDate;
    assignment.status = req.body.status;
    assignment.description = req.body.description;

    // save updated assignment to mongodb
    await assignment.save();

    // return to assignment listing page
    res.redirect('/assignments');
} catch (err) {
    return next(err);
}

};

// delete selected assignment
exports.delete = async function(req, res, next) {
    try {
        await Assignment.deleteOne({
            _id: req.params.id
        });

        // redirect to assignment listing page
        res.redirect('/assignments');
    } catch (err) {
        return next(err);
    }
};