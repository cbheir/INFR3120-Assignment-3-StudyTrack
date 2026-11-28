/* 
Reference: 
INFR3120U Lecture Slides and In Class Material
- CRUD Part 1.zip: webproject/config/db.js
- used it for assistance in retrieving database uri from environment variable 
*/

/* exports mongodb connection uri */
module.exports = {
    "URI": process.env.MONGODB_URI
};