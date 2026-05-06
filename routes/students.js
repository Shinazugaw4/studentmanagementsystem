const express = require('express');
const router = express.Router();

const Student = require('../models/Student');

// CREATE
router.post('/', async (req, res, next) => {
    try {
        const { firstname, lastname, course, year_level, section, gender } = req.body;

        if (!firstname || !lastname) {
            return res.status(400).json({
                success: false,
                message: "Firstname and lastname are required"
            });
        }

        const student = new Student({
            firstname,
            lastname,
            course,
            year_level,
            section,
            gender
        });

        await student.save();

        res.status(201).json({
            success: true,
            message: "Student created successfully",
            data: student
        });

    } catch (error) {
        next(error);
    }
});

// GET 
router.get('/', async (req, res, next) => {
    try {
        const filter = {};

        if (req.query.course) filter.course = req.query.course;
        if (req.query.year_level) filter.year_level = req.query.year_level;
        if (req.query.gender) filter.gender = req.query.gender;

        const students = await Student.find(filter);

        res.json({
            success: true,
            count: students.length,
            data: students
        });

    } catch (error) {
        next(error);
    }
});

//Delete
router.delete('/:id', async(req, res, next)=> {
    try{
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);
        if(!deletedStudent) {
        return res.status(404).json({message: "Student not found"});
        }
        res.json({ message: "Student deleted successfully"});
    } catch (error) {
        next(error);
    }
});



module.exports = router;

// UPDATE student
router.put('/:id', async (req, res, next) => {
    try {

        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.json({
            success: true,
            message: "Student updated successfully",
            data: updatedStudent
        });

    } catch (error) {
        next(error);
    }
});