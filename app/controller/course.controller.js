const express = require("express");
const app = express();
const { courses } = require("../model/course.model");


// array and objects can be destructured.
// destructuring allows you to use the properties/values of the collection as a separate variable.
// const sports = ["cricket", "hockey", "boxing"];
// sports[1] // - hockey
// //destructure
// const [cricket, hockey, boxing] = sports;

// // var cricket = "cricket"

// const student = {
//     id: 1,
//     name: "Vipin",
//     course: "Python"
// }

// student.id, student.name, student.course

// // destructure object
// const { id, course, name } = student;
// id, course, name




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