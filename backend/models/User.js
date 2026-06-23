const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // 🧍‍♂️ Basic Info
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters long"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },

    password_hash: {
      type: String,
      required: [true, "Password is required"],
    },

    // 📞 Contact Info
    phone: {
      type: String,
      trim: true,
      match: [/^[0-9]{10}$/, "Phone number must be 10 digits"],
      contactnumber: { type: String, default: "" },

    },

    // ⚧️ Demographics
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      default: "Other",
    },

    age: {
      type: Number,
      min: [12, "Age must be at least 12"],
      max: [100, "Age must be realistic (under 100)"],
    },

    height: {
      type: Number, // in centimeters
      min: [50, "Height must be above 50 cm"],
      max: [250, "Height must be below 250 cm"],
    },

    weight: {
      type: Number, // in kilograms
      min: [20, "Weight must be above 20 kg"],
      max: [250, "Weight must be below 250 kg"],
    },

    // 💳 Membership Info
    membership_type: {
      type: String,
      enum: ["Basic", "Gold", "Platinum"],
      default: "Basic",
    },

    // 🎯 Fitness Goal
    fitness_goal: {
      type: String,
      trim: true,
      default: "General Fitness",
    },

    // 🧠 Role
    role: {
      type: String,
      enum: ["admin", "customer"],
      default: "customer",
    },
  },
  { timestamps: true } // Auto createdAt / updatedAt
);

// ✅ Optional: Hide sensitive info when converting to JSON
userSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password_hash;
  return user;
};


module.exports = mongoose.model("User", userSchema);
