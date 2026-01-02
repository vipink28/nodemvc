const express = require("express");

const courseRouter = express.Router();

const courseController = require("../controller/course.controller");

courseRouter.get("/", courseController.fetchCourses)
courseRouter.get("/:courseid", courseController.fetchCourseById)

module.exports = {
    courseRouter
}