var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// reference: CRUD and Authentication lecture - Week 11
const passport = require('passport');
const session = require('express-session');
const { MongoStore } = require('connect-mongo')

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');


var app = express();
/* 
Reference: 
INFR3120U Lecture Slides and In Class Material
- CRUD Part 1.zip: webproject/config/app.js
- used it for assistance in database configuration path for studytrack 
*/

// import mongoose & database config
const mongoose = require('mongoose');
let DB = require('./config/db');

// connect to mongodb atlas
mongoose.connect(DB.URI);

// register assignment model and authentication model & strategies
require('./models/assignment');
require('./models/user');
require('./config/passport');

// import assignment routes
var assignmentsRouter = require('./routes/assignments')

// monitor database connection
let mongoDB = mongoose.connection;

mongoDB.on('error', console.error.bind(console, 'Connection Error'));

mongoDB.once('open', () => {
  console.log('Connected to StudyTrack MongoDB');


})


// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: DB.URI
  }),
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax'
  }
}));

// passport authentication
app.use(passport.initialize());
app.use(passport.session());

app.use(function(req, res, next) {
  res.locals.user = req.user || null;
  next();
});

app.use(express.static(path.join(__dirname, 'public')));
// serve installed bootstrap stylesheet
app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap/dist')));

app.use('/', indexRouter);
app.use('/users', usersRouter);

// mount assignment routes
app.use('/assignments', assignmentsRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
