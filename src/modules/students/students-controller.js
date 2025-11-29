const asyncHandler = require("express-async-handler");
const {
  getAllStudents,
  addNewStudent,
  getStudentDetail,
  setStudentStatus,
  updateStudent,
} = require("./students-service");

/**
 * @desc Get all students with filters
 * @route GET /students
 */
const handleGetAllStudents = asyncHandler(async (req, res) => {
  const payload = req.query || {};
  const students = await getAllStudents(payload);
  res.status(200).json({ success: true, data: students });
});

/**
 * @desc Add a new student
 * @route POST /students
 */
const handleAddStudent = asyncHandler(async (req, res) => {
  const payload = req.body;
  const result = await addNewStudent(payload);
  res.status(201).json({ success: true, message: result.message });
});

/**
 * @desc Update student
 * @route PUT /students/:id
 */
const handleUpdateStudent = asyncHandler(async (req, res) => {
  const payload = { ...req.body, id: req.params.id };
  const result = await updateStudent(payload);
  res.status(200).json({ success: true, message: result.message });
});

/**
 * @desc Get student detail
 * @route GET /students/:id
 */
const handleGetStudentDetail = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const student = await getStudentDetail(id);
  res.status(200).json({ success: true, data: student });
});

/**
 * @desc Set student active/inactive
 * @route POST /students/:id/status
 */
const handleStudentStatus = asyncHandler(async (req, res) => {
  const { id: userId } = req.params;
  const { reviewerId, status } = req.body;

  const result = await setStudentStatus({ userId, reviewerId, status });
  res.status(200).json({ success: true, message: result.message });
});

module.exports = {
  handleGetAllStudents,
  handleGetStudentDetail,
  handleAddStudent,
  handleStudentStatus,
  handleUpdateStudent,
};
