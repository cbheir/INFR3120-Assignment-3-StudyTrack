/*
References:
- INFR3120U Lecture slides & in class exercise materials
- Week 11 recorded lecture on authentication
- MEAN Stack Development.pptx (rendering ejs views)
- express generator starter project
*/
// import express & create router
var express = require('express');
var router = express.Router();
const passport = require('passport');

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

// google login
router.get('/auth/google',
  passport.authenticate('google', {
    scope: ['profile']
  })
);

// google callback
router.get('/auth/google/callback',
  passport.authenticate('google', {
    failureRedirect: '/login'
  }),
  function(req,res) {
    res.redirect('/assignments');
  }
);

// github login
router.get('/auth/github',
  passport.authenticate('github')
);

// github callback
router.get('/auth/github/callback',
  passport.authenticate('github', {
    failureRedirect: '/login'
  }),
  function(req,res) {
    res.redirect('/assignments');
  }
);

// logout
router.post('/logout', function(req, res, next) {
  req.logout(function(err) {
    if (err) {
      return next(err);
    }

    res.redirect('/');
  });
});

module.exports = router;
