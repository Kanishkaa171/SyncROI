const mongoose = require("mongoose");
const MeetingAudit = require("../models/MeetingAudit");

const { analyzeMeeting } = require("../services/meetingAnalysis");

// GET all meetings
const getMeetings = async (req, res, next) => {
    try {
        const meetings = await MeetingAudit.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: meetings.length,
            meetings
        });
    } catch (error) {
        next(error);
    }
};

// GET one meeting
const getMeetingById = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid meeting ID"
            });
        }

        const meeting = await MeetingAudit.findById(id);

        if (!meeting) {
            return res.status(404).json({
                success: false,
                message: "Meeting not found"
            });
        }

        res.status(200).json({
            success: true,
            meeting
        });
    } catch (error) {
        next(error);
    }
};

// CREATE and analyse meeting
const createMeeting = async (req, res, next) => {
    try {
        const {
            title,
            department,
            attendeesCount,
            durationMins,
            hourlyRate = 1200,
            agenda = "",
            meetingDate
        } = req.body;

        if (
            !meetingDate ||
            isNaN(new Date(meetingDate).getTime()) ||
            typeof title !== "string" ||
            !title.trim() ||
            typeof department !== "string" ||
            !department.trim() ||
            !Number.isFinite(attendeesCount) ||
            !Number.isFinite(durationMins) ||
            !Number.isFinite(hourlyRate) ||
            attendeesCount < 1 ||
            durationMins <= 0 ||
            hourlyRate < 0 ||
            typeof agenda !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid meeting details"
            });
        }

        const analysis = analyzeMeeting({
            title,
            attendeesCount,
            durationMins,
            hourlyRate,
            agenda
        });

        const meeting = await MeetingAudit.create({
            title: title.trim(),
            department: department.trim(),
            attendeesCount,
            durationMins,
            hourlyRate,
            agenda,
            meetingDate: new Date(meetingDate),
            ...analysis
        });

        res.status(201).json({
            success: true,
            message: "Meeting analysed and saved successfully",
            meeting
        });
    } catch (error) {
        next(error);
    }
};

// CONVERT meeting to async
const convertToAsync = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid meeting ID"
            });
        }

        const meeting = await MeetingAudit.findById(id);

        if (!meeting) {
            return res.status(404).json({
                success: false,
                message: "Meeting not found"
            });
        }

        if (!meeting.isAsyncCandidate) {
            return res.status(400).json({
                success: false,
                message: "This meeting is not eligible for async conversion"
            });
        }

        const updatedMeeting = await MeetingAudit.findOneAndUpdate(
            {
                _id: id,
                status: "pending"
            },
            {
                $set: {
                    status: "converted",
                    convertedAt: new Date(),
                    savedAmount: meeting.estimatedCost,
                    reclaimedHours:
                        (meeting.attendeesCount * meeting.durationMins) / 60
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedMeeting) {
            return res.status(409).json({
                success: false,
                message: "Meeting has already been converted"
            });
        }

        res.status(200).json({
            success: true,
            message: "Meeting converted to async successfully",
            meeting: updatedMeeting
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getMeetings,
    getMeetingById,
    createMeeting,
    convertToAsync
};