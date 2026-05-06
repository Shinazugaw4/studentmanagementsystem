const mongoose = require('mongoose');

//SCHEMA
const studentSChema = new mongoose.Schema({
    firstname: String,
    lastname: String,
    course: String,
    year_level: Number,
    section: String,
    gender: String
});

//MODEL

const Student = mongoose.model('Student', studentSChema);

module.exports = Student;