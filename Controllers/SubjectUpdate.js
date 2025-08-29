const Semester = require('../Subject'); 
const Student = require('../Model');

exports.SubjectUpdate = async (req, res) => {
  const { Course, Semester: semesterNumber, SubjectName } = req.body;

  try {
    // Check if Semester record already exists
    const existing = await Semester.findOne({ Course, Semester: semesterNumber });

    let semesterRecord;
    if (!existing) {
      // Create new if not exists
      semesterRecord = await Semester.create({
        Course,
        Semester: semesterNumber,
        SubjectName,
      });
    } else {
      // Update if exists
      await Semester.updateOne(
        { Course, Semester: semesterNumber },
        { $set: { SubjectName } }
      );
      semesterRecord = await Semester.findOne({ Course, Semester: semesterNumber });
    }

    // 🔑 Update subjects for all students in that Course + Semester
    const studentUpdate = await Student.updateMany(
      { course: Course, semester: semesterNumber },
      { $set: { subjects: SubjectName } }
    );

   

    res.status(200).json({
      message: existing ? 'Subjects updated successfully' : 'Subjects created successfully',
      semester: semesterRecord,
      studentUpdate,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error updating subjects',
      error: error.message,
    });
  }
};
