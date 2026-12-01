/*
References:
- INFR3120U MongoDB Lecture slides & in class exercise materials
- Recorded week 11 crud and authentication lecture 
*/

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema ({
    provider: String,
    providerID: String,
    displayName: String
});

UserSchema.index(
    { provider: 1, providerID: 1 },
    { unique: true }
);

mongoose.model('User', UserSchema);