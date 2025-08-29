const Student = require('../Model'); // Make sure path is correct

const createStudent = async (req, res) => {
  try {
    // Parse stringified JSON from 'data' field
    const {
      rollNumber,
      firstName,
      lastName,
      fatherName,
      category,
      dob,
      address,
      course,
      semester,
      subjects,
      TotalFees,
      Discount,
      DueFees,
      PayFees,
      Assignment,
      studentDashboard,
      result,
     
      RegistrationFees
    } = JSON.parse(req.body.data);
    console.log(req.body.data);

    const generatePassword = (firstName) => {
      const cleanName = firstName.trim().toLowerCase(); 
      const randomDigits = Math.floor(1000 + Math.random() * 9000);
      return `${cleanName}${randomDigits}`;
    };

    const newStudent = await Student.create({
      photo: req.file?.path || '',
      rollNumber,
      firstName,
      lastName,
      fatherName,
      category,
      dob,
      address,
      course,
      semester,
      Password: generatePassword(firstName),
      subjects: subjects || [],
      TotalFees,
      Discount,
      DueFees,
      PayFees,
      Assignment: Assignment || {},
      studentDashboard: studentDashboard || {},
      result: result || {},
      RegistrationFees
    });

    res.status(201).json({
      message: 'Student created successfully',
      data: newStudent
    });

  } catch (error) {
    console.error(error);
    if (error.code === 11000 && error.keyPattern?.rollNumber) {
      return res.status(409).json({ message: 'Roll number already exists' });
    }
    res.status(500).json({ message: 'Failed to create student', error: error.message });
  }
};

module.exports = {
  createStudent
};
