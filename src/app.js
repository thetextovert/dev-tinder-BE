import express from "express";
const app = express();
const port = 3000;
import { connectDB } from "./config/database.js";
import { User } from "./model/user.js"; //imported user model
import { validateSignupData } from "./utils/validation.js";
import bcrypt from "bcrypt";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import { userAuth } from "./middlewares/auth.js";
app.use(cookieParser()); //middleware to parse cookies
app.use(express.json()); //middleware to parse JSON request bodies
//API to register a user
app.post("/api/signup", async (req, res) => {
  //creating an instance of user model
  try {
    const user = new User(req?.body); //this will be added  as a document in the user collection---dynamic API created
    const validation = validateSignupData(req?.body);
    if (!validation.isValid) {
      return res.status(400).send(validation.errors);
    }
    const passwordHash = await bcrypt.hash(user?.password, 10);
    user.password = passwordHash;
    user.emailId = String(user.emailId).trim().toLowerCase();
    await user.save().then(() => {
      res.status(201).send("User registered successfully");
    });
  } catch (error) {
    res.status(500).send("Error registering user: " + error.message);
  }
});
//API to logiun a user
app.post("/api/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;
    // Basic presence check
    if (!emailId || !password) {
      return res.status(400).send("emailId and password are required");
    }
    // normalize the email to match how it's stored (schema uses lowercase + trim)
    const normalizedEmail = String(emailId).trim().toLowerCase();
    console.log("Login attempt for:", normalizedEmail);
    const user = await User.findOne({ emailId: normalizedEmail });
    if (user) {
      const isPasswordValid = await user.validatePassword(password);
      if (isPasswordValid) {
        const token = await user.getJWT();
        res.cookie("token", token);
        res.status(200).send("Login successful");
      } else {
        res.status(400).send("Invalid password");
      }
    } else {
      res.status(400).send("User not found");
    }
  } catch (error) {
    res.status(400).send("Error logging in user: " + error.message);
  }
});
app.get("/api/profile", userAuth, async (req, res) => {
  try {
    const user = req.user;
    res.status(200).send(user);
  } catch (error) {
    res.status(400).send("Error fetching profile: " + error.message);
  }
});
//API to fetch user details based on emailId
app.get("/api/user", async (req, res) => {
  const mailId = req.body.emailId;
  try {
    await User.find({ emailId: mailId }).then((user) => {
      if (!user) {
        return res.status(404).send("User not found");
      }
      res.status(200).send(user);
    });
  } catch (error) {
    res.status(500).send("Error fetching user: " + error.message);
  }
});
//API to fetch all users for feed
app.get("/api/feed", async (req, res) => {
  try {
    await User.find({}).then((user) => {
      if (!user) {
        return res.status(404).send("User not found");
      }
      res.status(200).send(user);
    });
  } catch (error) {
    res.status(500).send("Error fetching user: " + error.message);
  }
});
//API to update user details
app.patch("/api/user", async (req, res) => {
  const userId = req.body._id;
  try {
    const updatedUser = await User.findByIdAndUpdate(userId, req.body, {
      new: true,
    });
    if (!updatedUser) {
      return res.status(404).send("User not found");
    }
    res.status(200).send(`user updated successfully ${updatedUser}`);
  } catch (error) {
    res.status(500).send("Error updating user: " + error.message);
  }
});
//API to delete user
app.delete("/api/user", async (req, res) => {
  const userId = req.body._id;
  try {
    const deletedUser = await User.findByIdAndDelete(userId);
    if (!deletedUser) {
      return res.status(404).send("User not found");
    }
    res.status(200).send(`user deleted successfully ${deletedUser}`);
  } catch (error) {
    res.status(500).send("Error deleting user: " + error.message);
  }
});
// Connect to the database and start the server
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
