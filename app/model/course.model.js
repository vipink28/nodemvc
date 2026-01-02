const mongoose = require("mongoose")

const courseSchema = new mongoose.Schema({
    courseName: {
        type: String,
        required: true
    },
    fees: {
        type: Number,
        required: true
    },
    duration: {
        type: String,
        required: true
    },
    startDate: {
        type: String,
        required: true
    }
})


module.exports = mongoose.model("Course", courseSchema);