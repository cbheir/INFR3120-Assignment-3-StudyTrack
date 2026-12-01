/*
References:
- INFR3120U Lecture slides & in class exercise materials
- MEAN Stack Development.pptx (rendering ejs views)
- express generator starter project
*/
// import express & create router
var express = require('express');
var router = express.Router();

/* render studytrack home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'StudyTrack' });
});

// GET route to display login page, reference: week 11 recorded lecture 
router.get('/login', function(req, res, next) {
  if (!req.user) {
    res.render('login', { title: 'Login'});
  } else {
    res.redirect('/assignments');
  }
});

module.exports = router;
