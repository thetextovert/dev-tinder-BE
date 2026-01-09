import mongoose from "mongoose";
import validator from "validator";
const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true, // Remove whitespace
      minlength: 3,
      maxlength: 30,
    },
    lastName: {
      type: String,
      required: true,
      trim: true, // Remove whitespace
      maxlength: 30,
    },
    emailId: {
      type: String,
      required: true,
      unique: true,
      lowercase: true, // Ensure email is stored in lowercase
      trim: true, // Remove whitespace
      // //validate: validator.isEmail,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      maxlength: 128,
      // //validate: validator.isStrongPassword,
    },
    age: {
      type: Number,
      required: true,
      min: 18, //minimum age 18
      max: 60, //maximum age 60
    },
    gender: {
      type: String,
      validate: {
        validator: function (v) {
          return v === "male" || v === "female" || v === "other";
        },
        message: "Gender must be 'male', 'female', or 'other'",
      },
    },
    about: {
      type: String,
      default: "This is the default bio",
    },
  },
  {
    timestamps: true, // Automatically manage createdAt and updatedAt fields
  }
);

export const User = mongoose.model("User", userSchema);
