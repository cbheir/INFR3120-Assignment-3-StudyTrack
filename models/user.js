/*
References:
- INFR3120U MongoDB Lecture slides & in class exercise materials
- Recorded week 11 crud and authentication lecture 
*/

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema ({
    provider: String,
    providerId: String,
    displayName: String
});

UserSchema.index(
    { provider: 1, providerId: 1 },
    { unique: true }
);

mongoose.model('User', UserSchema);