const mongoose = require('mongoose');

const complaintSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        category: {
            type: String,
            required: true,
            enum: ['Electrical', 'Plumbing', 'Classroom Resource', 'WiFi/Internet', 'Other'],
        },
        priority: {
            type: String,
            required: true,
            enum: ['Low', 'Medium', 'High'],
            default: 'Medium',
        },
        image: {
            type: String,
            required: false,
        },
        status: {
            type: String,
            required: true,
            enum: ['Pending', 'Assigned', 'In Progress', 'Resolved'],
            default: 'Pending',
        },
        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
    },
    {
        timestamps: true,
    }
);

const Complaint = mongoose.model('Complaint', complaintSchema);

module.exports = Complaint;
