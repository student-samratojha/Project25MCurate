// models/Project.js
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    user: {
      // reference to User
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
      default: "", // optional, for screenshot
    },
    techStack: {
      type: [String],
      default: [],
    },
    liveLink: {
      type: String,
      default: "", // optional, GitHub or live demo
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Project", projectSchema);
