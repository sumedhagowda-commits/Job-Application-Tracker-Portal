const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  userId: String,
  companyName: String,
  role: String,
  status: {
    type: String,
    enum: ["Applied", "Interview", "Offer", "Rejected"],
    default: "Applied"
  },
  applicationDate: String,
  interviewDate: String,
  notes: String
});

module.exports = mongoose.model("Job", jobSchema);