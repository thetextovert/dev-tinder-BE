import express from "express";
const app = express(); 
const port = 3000;
import { connectDB } from "./config/database.js";
import { User } from "./model/user.js"; //imported user model

app.post("/api/signup", async (req, res) => {
    const user=new User ({
        firstName: "virat",
        lastName: "Kohli",
        emailId: "VK@example.com",
        age: 35,
        gender: "Male",
        password: "password23"
    }); 
   await user.save()
    .then(() => {
        res.status(201).send("User registered successfully");
    })
    .catch((error) => {
        res.status(500).send("Error registering user: " + error.message);
    });
});


connectDB()
  .then(() => {
    console.log("Database connection established");
    app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
  });
