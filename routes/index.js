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

module.exports = router;
