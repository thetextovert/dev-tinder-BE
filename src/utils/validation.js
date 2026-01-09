import validator from "validator";
export const validateSignupData = (data) => {
  const errors = {};
  if (data) {
    if (
      !data.firstName ||
      data.firstName.trim().length < 3 ||
      data.firstName.trim().length > 30
    ) {
      errors.firstName = "First name must be between 3 and 30 characters.";
    }
    if (!data.lastName || data.lastName.trim().length > 30) {
      errors.lastName = "Last name must be less than 30 characters.";
    }
    // if (!data.emailId || !validator.isEmail(data.emailId)) {
    //     console.log("Validating email:", data.emailId);
    //   errors.emailId = "Invalid email address.";
    // }
    // if (!data.password || !validator.isStrongPassword(data.password)) {
    //   errors.password = "Password is not strong enough.";
    // }
    if (!data.age || data.age < 18 || data.age > 60) {
      errors.age = "Age must be between 18 and 60.";
    }
    if (data.gender && !["male", "female", "other"].includes(data.gender)) {
      errors.gender = "Gender must be 'male', 'female', or 'other'.";
    }
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
