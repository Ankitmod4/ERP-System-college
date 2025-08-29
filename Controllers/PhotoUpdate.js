const Student = require('../Model'); // Ensure correct path

// Update only student photo
const updateStudentPhoto = async (req, res) => {
  try {
    const { rollNumber } = req.query; // Student ID from request params
    console.log(rollNumber)
    if (!req.file) {
      return res.status(400).json({ message: "Photo is required" });
    }

    // Cloudinary URL will be available in req.file.path
    const updatedStudent = await Student.findOneAndUpdate(
      { rollNumber: rollNumber },
      { photo: req.file.path },  // store Cloudinary URL
      { new: true }              // return updated document
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "Student photo updated successfully",
      data: updatedStudent
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update student photo", error: error.message });
  }
};

module.exports = {
  updateStudentPhoto
};
