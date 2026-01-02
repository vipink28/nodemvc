const express = require("express");
// const studentModel = require("../model/student.model");
const Student = require("../model/student.model");

const app = express();

async function addStudent(req, res) {
    const { name, course, fees } = req.body;
    if (!name && !course && !fees) {
        return res.json({
            error: "Bad Request"
        })
    }
    try {
        const newStudent = new Student({ name, course, fees });
        await newStudent.save();
        res.json(newStudent);
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

async function updateStudent(req, res) {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(req.params.studentid, req.body, {
            new: true,
            runValidators: true
        })
        if (!updateStudent) {
            res.status(404).json({ error: "Student not found" })
        }
        res.json(updatedStudent)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

async function deleteStudent(req, res) {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.studentid)
        if (!deletedStudent) {
            return res.status(404).json({ error: "Student not found" })
        }
        res.json({ message: "Student deleted successfully" })

    } catch (error) {
        return res.status(404).json({ error: error.message })
    }
}

async function softDeleteStudent(req, res) {
    try {
        const student = await Student.findByIdAndUpdate(req.params.studentid, { isDeleted: true }, { new: true })
        if (!student) {
            return res.status(404).json({ error: "Student not found" })
        }
        res.json({ message: "Student deleted successfully" })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

//students?page=2&limit=5
async function fetchStudents(req, res) {
    try {
        const filter = { isDeleted: false }
        const page = Number(req.query.page) || 1
        const limit = Number(req.query.limit) || 10
        const skip = (page - 1) * limit;
        const sortBy = req.query.sortBy || "name"
        const order = req.query.order === "desc" ? -1 : 1

        if (req.query.name) {
            filter.name = req.query.name
        }
        if (req.query.course) {
            filter.course = req.query.course
        }
        if (req.query.fees) {
            filter.fees = Number(req.query.fees)
        }
        const students = await Student.find(filter).sort({ [sortBy]: order }).skip(skip).limit(limit);
        res.json(students);
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

async function fetchStudentById(req, res) {
    try {
        const student = await Student.findById(req.params.studentid)
        if (!student) {
            return res.status(404).json({ error: "Student not found" })
        }
        res.json(student);

    } catch (error) {
        res.status(400).json({ error: "Invalid student Id" })
    }
}






module.exports = {
    fetchStudents,
    fetchStudentById,
    addStudent,
    updateStudent,
    deleteStudent,
    softDeleteStudent
}