const mongoose = require('mongoose');

const AssignmentSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Submitted', 'Not Submitted'],
    required: true
  },
  deadline: {
    type: String,
    default: 'N/A'
  }
});


let studentSchema = new mongoose.Schema({
  photo: {
    type: String, // Can be a URL or base64 string
    required: false
  },
  rollNumber: {
    type: String,
    required: true,
    // unique: true
  },
  firstName: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: false
  },
  fatherName: {                 // 👈 NEW
    type: String,
    required: true
  },
  category: {                   // 👈 NEW
    type: String,
    // enum: ['GEN.', 'OBC', 'SC', 'ST','MBC'],
    required: false
  },
  dob: {                        // 👈 NEW
    type: Date,
    required: false
  },
  address: {                    // 👈 NEW
    type: String,
    required: false
  },
  course: {
    type: String,
    required: true
  },
  semester: {
    type: String,
    required: false
  },
  subjects: {
    type: [String],
    required: false
  },
  TotalFees: {
    type: Number,
    required: false
  },
  Discount: {
    type: Number,
  },
  
  DueFees: {
    type: Number,
  },
  PayFees: {
    type: Number,
  },
   type: [AssignmentSchema],
  Password: {
    type: String,
    required: false
  },

  // Extra Dashboard/Result/Notice fields 👇
  studentDashboard: {           // 👈 NEW
    type: Object,
    default: {}
  },
  result: {                     // 👈 NEW
    type: Object,
    default: {}
  },
  RegistrationFees:{
    type: Number,
    required: false
  }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
