
const mongoose = require("mongoose");

const codingProblemSchema = new mongoose.Schema(
  {
    // Problem title
    title: {
      type: String,
      required: [true, "Problem title is required"],
      trim: true,
      minlength: 3,
      maxlength: 200
    },

    // Optional problem description
    description: {
      type: String,
      trim: true
    },

    // Coding platform
    platform: {
      type: String,
      enum: [
        "LeetCode",
        "HackerRank",
        "CodeChef",
        "Codeforces",
        "GeeksforGeeks",
        "Other"
      ],
      default: "Other"
    },

    // Problem difficulty
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true
    },

    // Main problem topic
    topic: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100
    },

    // Additional searchable tags
    tags: {
      type: [{ type: String, trim: true }],
      default: []
    },

    // Optional problem URL
    problemUrl: {
      type: String,
      trim: true,
      default: "",
      validate: {
        validator: function (value) {
          return !value || /^https?:\/\/.+$/i.test(value);
        },
        message: "Invalid URL"
      }
    },

    // Problem completion status
    status: {
      type: String,
      enum: ["To Do", "Attempted", "Solved"],
      default: "To Do"
    },

    // Personal notes
    notes: {
      type: String,
      trim: true,
      maxlength: 5000,
      default: ""
    },

    // Bookmark functionality
    isBookmarked: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("CodingProblem", codingProblemSchema);
