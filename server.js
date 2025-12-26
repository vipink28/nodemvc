const express = require("express");
require("dotenv").config();
const app = express();

app.use(express.json());

const studentController = require("./app/controller/student.controller");
const courseController = require("./app/controller/course.controller");

app.get("/students", studentController.fetchStudents)
app.get("/students/:studentid", studentController.fetchStudentById)
app.post("/students", studentController.addStudent)

app.get("/courses", courseController.fetchCourses)
app.get("/courses/:courseid", courseController.fetchCourseById)



//app.use("/site", express.static(path.join(__dirname, 'public')))


const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log("server is running on port " + port);
})