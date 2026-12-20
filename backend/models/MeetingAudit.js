const mongoose = require("mongoose");

const meetingAuditSchema = new mongoose.Schema({

    // Basic meeting information
    title: {
        type: String,
        required: true,
        trim: true
    },

    department: {
        type: String,
        required: true,
        trim: true
    },

    meetingDate: {
    type: Date,
    required: true,
    default: Date.now
    },

    // Meeting details
    attendeesCount: {
        type: Number,
        required: true,
        min: 1
    },

    durationMins: {
        type: Number,
        required: true,
        min: 1
    },

    hourlyRate: {
        type: Number,
        default: 1200,
        min: 0
    },

    agenda: {
        type: String,
        default: "",
        trim: true
    },

    // Business analysis results
    estimatedCost: {
        type: Number,
        required: true
    },

    hasAgenda: {
        type: Boolean,
        default: false
    },

    isAsyncCandidate: {
        type: Boolean,
        default: false
    },

    focusDisruptionMins: {
        type: Number,
        default: 0
    },

    // Meeting lifecycle
    status: {
        type: String,
        enum: ["pending", "converted"],
        default: "pending"
    },

    savedAmount: {
        type: Number,
        default: 0
    },

    reclaimedHours: {
        type: Number,
        default: 0
    },

    convertedAt: {
        type: Date,
        default: null
    }

}, {
    timestamps: true
});

const MeetingAudit = mongoose.model(
    "MeetingAudit",
    meetingAuditSchema
);

module.exports = MeetingAudit;