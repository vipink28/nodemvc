const express = require("express");
const app = express();
const { courses } = require("../model/course.model");


// CRUD
//get all courses.
function fetchCourses(req, res) {
    res.json(courses);
}

//get course by id
function fetchCourseById(req, res) {
    const courseId = req.params.courseid;
    const course = courses[courseId];
    if (course) {
        res.json(course);
    } else {
        res.status(404).json({ error: "Course not found" })
    }
}

module.exports = {
    fetchCourses,
    fetchCourseById
}