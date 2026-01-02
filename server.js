const express = require("express");
require("dotenv").config();
const path = require("path")
const { studentRouter } = require("./app/routes/student.routes");
const { courseRouter } = require("./app/routes/course.routes");
const app = express();
const connectDB = require("./app/config/db.js");

// connect to database
connectDB();


app.use(express.json());

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app', 'view'))

app.use("/students", studentRouter)
app.use("/courses", courseRouter)

app.use("/", express.static(path.join(__dirname, 'public')))
app.get("/about", (req, res) => {
    res.render("about", {
        docTitle: "My page",
        title: "Template Engines"
    })
})

const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log("server is running on port " + port);
})