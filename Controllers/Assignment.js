const Status = require('../StudentSchema');
const Student = require('../StudentSchema'); // 👈 same schema import ho raha hai

// 🔹 Create Assignment Status for Multiple Subjects
exports.Assignment = async (req, res) => {
  try {
    const { studentName, semester, course, assignments } = req.body;

    // Validate all statuses
    const validStatuses = ['Submitted', 'Not Submitted'];
    const invalid = assignments.some(
      (a) => !a.subject || !validStatuses.includes(a.status)
    );

    if (invalid) {
      return res.status(400).json({
        message: 'Each subject must have a valid status: Submitted or Not Submitted',
      });
    }

    // 🔎 Check if record already exists
    const data = await Status.findOne({ studentName });

    if (data) {
      // ✅ Update Status collection
      await Status.updateOne(
        { studentName },
        { $set: { semester, course, assignments } }
      ); 
   
      return res.status(200).json({
        message: 'Assignment status updated successfully',
        data,
      });
    }

    // 🚀 Create new Status record
    const newStatus = await Status.create({
      studentName,
      semester,
      course,
      assignments,
    });

    res.status(201).json({
      message: 'Assignment status record created successfully',
      data: newStatus,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create status record',
      error: error.message,
    });
  }
};
