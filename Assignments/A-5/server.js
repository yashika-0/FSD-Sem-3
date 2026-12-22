
require("dotenv").config();

const http = require("http");
const mongoose = require("mongoose");
const Student = require("./student");

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        server.listen(5000, () => {
            console.log("Server running at http://localhost:5000");
        });
    })
    .catch(err => {
        console.log("MongoDB connection failed:", err.message);
    });

const server = http.createServer(async (req, res) => {

    res.setHeader("Content-Type", "application/json");

    // GET: Fetch all students
    if (req.method === "GET" && req.url === "/students") {
        try {
            const students = await Student.find();

            res.end(JSON.stringify(students));
        }
        catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({
                message: "Error fetching students"
            }));
        }
    }

    // POST: Add a new student
    else if (req.method === "POST" && req.url === "/students") {
        try {
            let body = "";

            for await (const chunk of req) {
                body += chunk;
            }

            const data = JSON.parse(body);

            const student = new Student(data);
            await student.save();

            res.statusCode = 201;
            res.end(JSON.stringify({
                message: "Student added successfully",
                student: student
            }));
        }
        catch (err) {
            res.statusCode = 400;
            res.end(JSON.stringify({
                message: "Error adding student",
                error: err.message
            }));
        }
    }

    else {
        res.statusCode = 404;
        res.end(JSON.stringify({
            message: "Route not found"
        }));
    }
});
