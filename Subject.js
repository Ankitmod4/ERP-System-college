const mongoose = require('mongoose');

const SemesterSchema = new mongoose.Schema({
  Course: {
    type: String,
    required: true,
    enum: ['B.C.A.', 'B.A.', 'B.COM.', 'B.SC.'],
  },
  Semester: {
    type: Number,
    required: true,
    enum: [1, 2, 3, 4, 5, 6],
  },
  SubjectName: {
    type: [String],
    required: true,
  },
});

module.exports = mongoose.model('Semesters', SemesterSchema);
