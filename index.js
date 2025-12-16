// check that file starts
console.log("index.js started");

// import required modules
const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");

// create express app
const app = express();

// middleware to read form data
app.use(bodyParser.urlencoded({ extended: true }));

// home route
app.get("/", (req, res) => {
  res.send("hello it is my first express application");
});

// about route
app.get("/about", (req, res) => {
  res.send("This is basic express application");
});

// route with parameters
app.get("/users/:userId/books/:bookId", (req, res) => {
  res.json(req.params);
});

// read all students
app.get("/GetStudents", (req, res) => {
  fs.readFile(__dirname + "/Student.json", "utf8", (err, data) => {
    if (err) {
      return res.send("Error reading file");
    }

    res.json({
      status: true,
      studentdata: JSON.parse(data),
    });
  });
});

// read student by id
app.get("/GetStudentid/:id", (req, res) => {
  fs.readFile(__dirname + "/Student.json", "utf8", (err, data) => {
    if (err) {
      return res.send("Error reading file");
    }

    const students = JSON.parse(data);
    const student = students["Student" + req.params.id];

    if (student) {
      res.json(student);
    } else {
      res.json({
        message: "Student not found",
        allStudents: students,
      });
    }
  });
});

// show student form
app.get("/studentinfo", (req, res) => {
  res.sendFile("StudentInfo.html", { root: __dirname });
});

// receive form data
app.post("/submit-data", (req, res) => {
  const name = req.body.firstName + " " + req.body.lastName;
  const age = req.body.myAge + " Gender: " + req.body.gender;
  const qual = "Qualification " + req.body.Qual;

  res.json({
    status: true,
    message: "form Details",
    data: {
      name: name,
      age: age,
      qualification: qual,
    },
  });
});

// START SERVER (VERY IMPORTANT)
app.listen(5000, () => {
  console.log("server is running on port 5000");
});


