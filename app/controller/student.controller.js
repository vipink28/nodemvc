const express = require("express");
const studentModel = require("../model/student.model");
const app = express();

function fetchStudents(req, res) {
    res.json(studentModel.students)
}

function fetchStudentById(req, res) {
    const studentid = Number(req.params.studentid);
    const student = studentModel.students[studentid];
    if (student) {
        res.json(student);
    } else {
        res.json({ error: "not found" })
    }
}

function addStudent(req, res) {
    if (!req.body.name && !req.body.course) {
        return res.json({
            error: "Bad Request"
        })
    }

    const newStudent = {
        id: studentModel.students.length,
        name: req.body.name,
        course: req.body.course
    }
    studentModel.students.push(newStudent);
    res.json(newStudent);
}


module.exports = {
    fetchStudents,
    fetchStudentById,
    addStudent
}