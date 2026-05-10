const express = require('express');
const {
    createComplaint,
    getComplaints,
    getComplaintById,
    updateComplaintStatus,
    assignComplaint,
} = require('../controllers/complaintController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.route('/').post(protect, upload.single('image'), createComplaint).get(protect, getComplaints);
router.route('/:id').get(protect, getComplaintById);
router.route('/:id/status').put(protect, updateComplaintStatus);
router.route('/:id/assign').put(protect, admin, assignComplaint);

module.exports = router;
