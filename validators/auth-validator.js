const {z, email} = require("zod");

//creating an object schema

const signupSchema = z.object({
  username: z.string({ required_error: "Name is required" })
    .trim()
    .min(3, { message: "Name must be at least 3 characters" })
    .max(255, { message: "Name must not be more than 255 characters" }),

  // 🎯 FIX: Added .email() for format validation and .trim().
  email: z.string({ required_error: "Email is required" }) // Added required_error for consistency
    .trim() // Removes leading/trailing whitespace
    .email({ message: "Invalid email address" }) // <-- THIS is the key fix
    .min(3, { message: "Email must be at least 3 characters" }) // Enforce minimum length
    .max(255, { message: "Email must not be more than 255 characters" }),

  phone: z.string({ required_error: "Phone is required" })
    .trim()
    .min(10, { message: "Phone number must be at least 10 digits" })
    .max(13, { message: "Phone number must not be more than 13 digits" })
    .regex(/^[0-9]+$/, "Phone number must contain only digits"),

  password: z.string({ required_error: "Password is required" })
    .trim()
    .min(6, { message: "Password must be at least 6 characters" })
    .max(255, { message: "Password must not be more than 255 characters" }),
});


// Login Schema

const loginSchema = z.object({

  // 🎯 FIX: Added .email() for format validation and .trim().
  email: z.string({ required_error: "Email is required" }) // Added required_error for consistency
    .trim() // Removes leading/trailing whitespace
    .email({ message: "Invalid email address" }) // <-- THIS is the key fix
    .min(3, { message: "Email must be at least 3 characters" }) // Enforce minimum length
    .max(255, { message: "Email must not be more than 255 characters" }),

  password: z.string({ required_error: "Password is required" })
    .trim()
    .min(6, { message: "Password must be at least 6 characters" })
    .max(255, { message: "Password must not be more than 255 characters" }),
});


module.exports = {signupSchema, loginSchema};