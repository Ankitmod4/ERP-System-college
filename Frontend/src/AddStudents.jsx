import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from 'axios'

const courses = ["B.A.", "B.Com", "B.Sc", "B.C.A."];
const semesters = [1, 2, 3, 4, 5, 6];

export default function AddStudents() {
  // Data state
  const [students, setStudents] = useState([]);
   
  const [uploading, setUploading] = useState(false);
  const [uploadingStudent, setUploadingStudent] = useState(null); // Track which student's image is uploading

  const [filteredStudents, setFilteredStudents] = useState([]);
  const [student, setStudent] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({
    name: "",
    semester: "",
    course: "",
  });

  useEffect(() => {
    fetch("http://localhost:3000/api/findUsers")
      .then((res) => res.json())
      .then((data) => {
        setStudent(data.data || []);
        setFiltered(data.data || []);
      })
      .catch((err) => console.error("Error fetching students:", err));
  }, []);

  // Filter function
  const applyFilters = () => {
    let result = student;

    if (filters.name.trim()) {
      result = result.filter((s) =>
        `${s.firstName} ${s.lastName}`
          .toLowerCase()
          .includes(filters.name.toLowerCase())
      );
    }
    if (filters.semester) {
      result = result.filter((s) => String(s.semester) === filters.semester);
    }
    if (filters.course.trim()) {
      result = result.filter((s) =>
        s.course.toLowerCase().includes(filters.course.toLowerCase())
      );
    }

    setFiltered(result);
  };

  useEffect(() => {
    applyFilters();
  }, [filters, student]);

  // Form state (all backend fields)
  const [form, setForm] = useState({
    roll: "",
    first: "",
    last: "",
    fatherName: "",
    category: "",
    dob: "",
    address: "",
    mobile: "",
    course: "",
    sem: "",
    photo: "",
    TotalFees: "",
    Discount: "",
    DueFees: "",
    PayFees: "",
    RegistrationFees: "",
  });

  const [loadingAdd, setLoadingAdd] = useState(false);
  const [loadingFetch, setLoadingFetch] = useState(false);

  // Fetch students again
  const fetchStudents = async () => {
    setLoadingFetch(true);
    try {
      const res = await fetch("http://localhost:3000/api/findUsers");
      const data = await res.json();

      const studentArray = Array.isArray(data)
        ? data
        : Array.isArray(data.students)
        ? data.students
        : [];

      setStudents(studentArray);
    } catch (error) {
      console.error("Error fetching students:", error);
      setStudents([]);
    } finally {
      setLoadingFetch(false);
    }
  };

  // Add student handler
  const handleAddStudent = async (e) => {
    e.preventDefault();
    setLoadingAdd(true);

    try {
      const formData = new FormData();
      formData.append("photo", form.photo);

      const payload = {
        rollNumber: form.roll,
        firstName: form.first,
        lastName: form.last,
        fatherName: form.fatherName,
        category: form.category,
        dob: form.dob,
        address: form.address,
        course: form.course,
        semester: form.sem,
        subjects: ["Maths", "Physics", "Computer Science"],
        TotalFees: Number(form.TotalFees),
        Discount: Number(form.Discount),
        DueFees: Number(form.DueFees),
        PayFees: Number(form.PayFees),
        RegistrationFees: Number(form.RegistrationFees),
        Assignment: {
          "Project Report": "Pending",
          "Lab Work": "Completed",
        },
        studentDashboard: { attendance: 85, grades: "A" },
        result: { semester: form.sem, GPA: 8.2 },
        noticeSection: ["Exam on 1st March", "Holiday on 15th August"],
      };

      formData.append("data", JSON.stringify(payload));

      const res = await fetch("http://localhost:3000/api/students", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to add student");

      alert("Student added successfully!");
      setForm({
        roll: "",
        first: "",
        last: "",
        fatherName: "",
        category: "",
        dob: "",
        address: "",
        mobile: "",
        course: "",
        sem: "",
        photo: "",
        TotalFees: "",
        Discount: "",
        DueFees: "",
        PayFees: "",
        RegistrationFees: "",
      });
      fetchStudents();
    } catch (error) {
      console.error(error);
      alert("Something went wrong while adding student!");
    } finally {
      setLoadingAdd(false);
    }
  };

   const handleImageUpload = async (e, rollNumber) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("photo", file);
      
    try {
      setUploading(true);
      setUploadingStudent(rollNumber); // Set which student's image is being uploaded
      await axios.put(
        `http://localhost:3000/api/student/photo/?rollNumber=${rollNumber}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      alert("Photo updated successfully!");
      window.location.reload(); // reload so updated photo shows
    } catch (error) {
      console.error("Error uploading photo:", error);
      alert("Failed to upload photo");
    } finally {
      setUploading(false);
      setUploadingStudent(null); // Reset uploading student
    }
  };

  // trigger hidden file input
  const triggerFileInput = (rollNumber) => {
    document.getElementById(`fileInput-${rollNumber}`).click();
  };
  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      {/* HEADER */}
      <header className="bg-black bg-opacity-70 sticky top-0 z-50 p-4 shadow flex justify-between items-center">
        <h1 className="text-xl font-bold text-purple-400">Students</h1>
        <nav className="space-x-4 text-sm">
          <a href="/admin-dashboard" className="hover:text-purple-300">
            Dashboard
          </a>
          <a href="/fees" className="hover:text-purple-300">
            Fees
          </a>
          <a href="/assignments" className="hover:text-purple-300">
            Assignments
          </a>
          <a href="/subjects" className="hover:text-purple-300">
            Subjects
          </a>
          <Link to="/admin/logout" className="hover:text-red-400 font-bold">
            Logout
          </Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        {/* ADD STUDENT FORM */}
        <section className="bg-gray-800 p-6 rounded-xl mb-8">
          <h3 className="text-lg font-semibold mb-4">Add New Student</h3>
          <form
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
            onSubmit={handleAddStudent}
          >
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setForm({ ...form, photo: e.target.files[0] })}
              className="col-span-1 p-2 rounded bg-gray-700 border border-gray-600 text-white"
            />
            <input
              type="text"
              placeholder="Roll Number"
              value={form.roll}
              onChange={(e) => setForm({ ...form, roll: e.target.value })}
              className="p-2 rounded bg-gray-700 border border-gray-600"
              required
            />
            <input
              type="text"
              placeholder="First Name"
              value={form.first}
              onChange={(e) => setForm({ ...form, first: e.target.value })}
              className="p-2 rounded bg-gray-700 border border-gray-600"
              required
            />
            <input
              type="text"
              placeholder="Last Name"
              value={form.last}
              onChange={(e) => setForm({ ...form, last: e.target.value })}
              className="p-2 rounded bg-gray-700 border border-gray-600"
              required
            />
            <input
              type="text"
              placeholder="Father Name"
              value={form.fatherName}
              onChange={(e) => setForm({ ...form, fatherName: e.target.value })}
              className="p-2 rounded bg-gray-700 border border-gray-600"
            />
            <select
  value={form.category}
  onChange={(e) => setForm({ ...form, category: e.target.value })}
  className="p-2 rounded bg-gray-700 border border-gray-600"
  required
>
  <option value="">Select Category</option>
  <option value="General">General</option>
  <option value="SC">SC</option>
  <option value="ST">ST</option>
  <option value="OBC">OBC</option>
</select>

            <input
              type="date"
              value={form.dob}
              onChange={(e) => setForm({ ...form, dob: e.target.value })}
              className="p-2 rounded bg-gray-700 border border-gray-600"
            />
            <input
              type="text"
              placeholder="Address"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="p-2 rounded bg-gray-700 border border-gray-600"
            />
            <input
              type="text"
              placeholder="Mobile Number"
              value={form.mobile}
              onChange={(e) => {
    const val = e.target.value;
    if (/^[0-9]*$/.test(val) && val.length <= 10) {
      setForm({ ...form, mobile: val });
    }
  }}
              minLength={10}
              className="p-2 rounded bg-gray-700 border border-gray-600"
              required
            />
            <select
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              className="p-2 rounded bg-gray-700 border border-gray-600"
              required
            >
              <option value="">Select Course</option>
              {courses.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={form.sem}
              onChange={(e) => setForm({ ...form, sem: e.target.value })}
              className="p-2 rounded bg-gray-700 border border-gray-600"
              required
            >
              <option value="">Select Semester</option>
              {semesters.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Total Fees"
              value={form.TotalFees}
              onChange={(e) => setForm({ ...form, TotalFees: e.target.value })}
              className="p-2 rounded bg-gray-700 border border-gray-600"
            />
            <input
              type="number"
              placeholder="Scholarship"
              value={form.Discount}
              onChange={(e) => setForm({ ...form, Discount: e.target.value })}
              className="p-2 rounded bg-gray-700 border border-gray-600"
            />
            <input
              type="number"
              placeholder="Due Fees"
              value={form.DueFees}
              onChange={(e) => setForm({ ...form, DueFees: e.target.value })}
              className="p-2 rounded bg-gray-700 border border-gray-600"
            />
            <input
              type="number"
              placeholder="Pay Fees"
              value={form.PayFees}
              onChange={(e) => setForm({ ...form, PayFees: e.target.value })}
              className="p-2 rounded bg-gray-700 border border-gray-600"
            />
            <input
              type="number"
              placeholder="Registration Fees"
              value={form.RegistrationFees}
              onChange={(e) =>
                setForm({ ...form, RegistrationFees: e.target.value })
              }
              className="p-2 rounded bg-gray-700 border border-gray-600"
            />

            <button
              type="submit"
              disabled={loadingAdd}
              className="bg-purple-600 hover:bg-purple-800 transition py-2 px-4 rounded text-white font-semibold col-span-1 md:col-span-3 flex items-center justify-center gap-2"
            >
              {loadingAdd ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Adding...
                </>
              ) : (
                "Add Student"
              )}
            </button>
          </form>
        </section>
      </main>

      {/* Filter Students */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 rounded-2xl mt-8 shadow-lg border border-gray-700">
        <h2 className="text-2xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
          Filter Students
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <input
            type="text"
            placeholder="Search by name"
            value={filters.name}
            onChange={(e) => setFilters({ ...filters, name: e.target.value })}
            className="p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          />

          <select
            value={filters.semester}
            onChange={(e) =>
              setFilters({ ...filters, semester: e.target.value })
            }
            className="p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          >
            <option value="">Select Semester</option>
            {semesters.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={filters.course}
            onChange={(e) => setFilters({ ...filters, course: e.target.value })}
            className="p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          >
            <option value="">Select Course</option>
            {courses.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <button
            onClick={() => setFilters({ name: "", semester: "", course: "" })}
            className="p-3 rounded-lg bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold hover:opacity-90 transition"
          >
            Reset Filters
          </button>
        </div>

        <ul className="space-y-3">
 {filtered.slice(0, 4).map((student) => (
        <li
          key={student._id}
          className="bg-gray-800 p-4 rounded-lg border border-gray-700 hover:border-purple-500 transition flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          {/* Student Info */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={student.photo || "https://via.placeholder.com/150"}
                alt={`${student.firstName} ${student.lastName}`}
                className="w-12 h-12 rounded-full border border-gray-700 object-cover cursor-pointer"
                onClick={() => triggerFileInput(student.rollNumber)}
              />
              {/* Loader Overlay */}
              {uploadingStudent === student.rollNumber && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-full">
                  <span className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                </div>
              )}
            </div>
            <input
              type="file"
              id={`fileInput-${student.rollNumber}`}
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImageUpload(e, student.rollNumber)}
            />

            <div>
              <span className="font-semibold text-white text-lg">
                {student.firstName} {student.lastName}
              </span>
              <span className="block text-sm text-gray-400">
                Semester {student.semester} • {student.course}
              </span>
            </div>
          </div>

          {/* Fee Info */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-sm md:text-base w-full sm:w-auto">
            <div>
              <span className="block text-gray-400">Total Fees</span>
              <span className="font-semibold text-blue-400">
                ₹
                {student.TotalFees ||
                  (student.PayFees || 0) +
                    (student.Discount || 0) +
                    (student.DueFees || 0)}
              </span>
            </div>
            <div>
              <span className="block text-gray-400">Scholarship</span>
              <span className="font-semibold text-yellow-400">
                ₹{student.Discount || 0}
              </span>
            </div>
            <div>
              <span className="block text-gray-400">Paid Fees</span>
              <span className="font-semibold text-green-400">
                ₹{student.PayFees || 0}
              </span>
            </div>
            <div>
              <span className="block text-gray-400">Due Fees</span>
              <span className="font-semibold text-red-400">
                ₹{student.DueFees || 0}
              </span>
            </div>
          </div>
        </li>
      ))}
</ul>
        </div>


      <footer className="text-center text-sm text-gray-500 mt-12 p-6">
        &copy; 2025 JITM Kuchaman | Admin Panel
      </footer>
    </div>
  );
}