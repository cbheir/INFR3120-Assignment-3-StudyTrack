/*
References:
- INFR3120U MongoDB Lecture slides & in class exercise materials
- Recorded week 11 crud and authentication lecture 
- passportjs.org for assistance on google and github authentication
*/

const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GithubStrategy = require('passport-github2').Strategy;
const User = require('mongoose').model('User');


// find/create authetnicated user
async function verifyUser(profile, provider, done) {
    try {
        const user = await User.findOneAndUpdate(
            {
                provider: provider,
                providerId: profile.id
            },
            {
                $setOnInsert: {
                    displayName: profile.displayName ||
                                 profile.username || 'StudyTracj=k User'
                }
            },
            {
                upsert: true,
                returnDocument: 'after'
            }
        );
        return done(null, user);
    }   catch (err) {
        return done(err);
    }
}

// google authentication
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback',
    state: true
},  function(accessToken, refreshToken, profile, done) {
    verifyUser(profile, 'google', done);
}));

// github authentication
passport.use(new GithubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: '/auth/github/callback',
    state: true
},  function(accessToken, refreshToken, profile, done) {
    verifyUser(profile, 'github', done);
}));
// store user id
passport.serializeUser(function(user, done) {
    done(null, user.id);
});
// retrieve user
passport.deserializeUser(async function(id, done) {
    try{
        const user = await User.findById(id);
        done(null, user || false);
    } catch (err) {
        done(err);
    }
});