const Complaint = require('../models/Complaint');

// @desc    Create a new complaint
// @route   POST /api/complaints
// @access  Private
const createComplaint = async (req, res) => {
    const { title, description, category, priority } = req.body;
    const image = req.file ? req.file.path : null;

    const complaint = new Complaint({
        user: req.user._id,
        title,
        description,
        category,
        priority,
        image,
    });

    const createdComplaint = await complaint.save();
    res.status(201).json(createdComplaint);
};

// @desc    Get all complaints
// @route   GET /api/complaints
// @access  Private
const getComplaints = async (req, res) => {
    let complaints;
    if (req.user.role === 'student' || req.user.role === 'staff') {
        complaints = await Complaint.find({ user: req.user._id });
    } else {
        complaints = await Complaint.find({}).populate('user', 'name email').populate('assignedTo', 'name email');
    }
    res.json(complaints);
};

// @desc    Get complaint by ID
// @route   GET /api/complaints/:id
// @access  Private
const getComplaintById = async (req, res) => {
    const complaint = await Complaint.findById(req.params.id).populate('user', 'name email').populate('assignedTo', 'name email');

    if (complaint) {
        res.json(complaint);
    } else {
        res.status(404).json({ message: 'Complaint not found' });
    }
};

// @desc    Update complaint status
// @route   PUT /api/complaints/:id/status
// @access  Private/Admin/Staff
const updateComplaintStatus = async (req, res) => {
    const { status } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (complaint) {
        complaint.status = status;
        const updatedComplaint = await complaint.save();
        res.json(updatedComplaint);
    } else {
        res.status(404).json({ message: 'Complaint not found' });
    }
};

// @desc    Assign complaint to staff
// @route   PUT /api/complaints/:id/assign
// @access  Private/Admin
const assignComplaint = async (req, res) => {
    const { assignedTo } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (complaint) {
        complaint.assignedTo = assignedTo;
        complaint.status = 'Assigned';
        const updatedComplaint = await complaint.save();
        res.json(updatedComplaint);
    } else {
        res.status(404).json({ message: 'Complaint not found' });
    }
}


module.exports = { createComplaint, getComplaints, getComplaintById, updateComplaintStatus, assignComplaint };
