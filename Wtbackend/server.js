const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection setup
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "rushikesh", // change if needed
  database: "jobportal"
});

// Handle form submission
app.post("/submit", (req, res) => {
  const {
    firstName,
    lastName,
    email,
    phone,
    city,
    available_from,
    workType,
    degree,
    university,
    experience,
    skills,
    linkedin,
    portfolio,
    resumeLink,
    coverLetterLink
  } = req.body;

  // Insert into personal_info
  const personalQuery = `
  INSERT INTO personal_info 
  (first_name, last_name, email, phone, city, available_from, work_type)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`;

  db.query(personalQuery, [firstName, lastName, email, phone, city, available_from, workType], (err1) => {
    if (err1) {
      console.error("Error inserting into personal_info:", err1);
      return res.status(500).send("Server error: personal_info");
    }

    // Insert into education_info
    const educationQuery = `
      INSERT INTO education_info (email, degree, university)
      VALUES (?, ?, ?)`;

    db.query(educationQuery, [email, degree, university], (err2) => {
      if (err2) {
        console.error("Error inserting into education_info:", err2);
        return res.status(500).send("Server error: education_info");
      }

      // Insert into professional_info
      const professionalQuery = `
        INSERT INTO professional_info (email, experience, skills, linkedin, portfolio, resumeLink, coverLetterLink)
        VALUES (?, ?, ?, ?, ?, ?, ?)`;

      const professionalValues = [
        email,
        experience,
        skills,
        linkedin,
        portfolio,
        resumeLink,
        coverLetterLink
      ];

      db.query(professionalQuery, professionalValues, (err3) => {
        if (err3) {
          console.error("Error inserting into professional_info:", err3);
          return res.status(500).send("Server error: professional_info");
        }

        res.send("Application submitted successfully!");
      });
    });
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
