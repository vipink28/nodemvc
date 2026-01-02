const express = require("express");

const studentRouter = express.Router();

const studentController = require("../controller/student.controller");

studentRouter.get("/", studentController.fetchStudents)
studentRouter.get("/:studentid", studentController.fetchStudentById)
studentRouter.post("/", studentController.addStudent)
studentRouter.patch("/:studentid", studentController.updateStudent)
studentRouter.delete("/:studentid", studentController.deleteStudent)
studentRouter.patch("/delete/:studentid", studentController.softDeleteStudent)


module.exports = {
    studentRouter
}