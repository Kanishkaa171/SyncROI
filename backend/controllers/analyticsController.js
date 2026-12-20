const MeetingAudit = require("../models/MeetingAudit");

const getAnalytics = async (req, res, next) => {
    try {
        const meetings = await MeetingAudit.find().sort({ meetingDate: 1 });

        const totalMeetings = meetings.length;

        const totalMeetingCost = meetings.reduce(
            (sum, meeting) => sum + meeting.estimatedCost, 0
        );

        const convertedMeetings = meetings.filter(
            meeting => meeting.status === "converted"
        );

        const totalSavings = convertedMeetings.reduce(
            (sum, meeting) => sum + meeting.savedAmount, 0
        );

        const reclaimedHours = convertedMeetings.reduce(
            (sum, meeting) => sum + meeting.reclaimedHours, 0
        );

        const asyncCandidates = meetings.filter(
            meeting => meeting.isAsyncCandidate
        ).length;

        const meetingsWithoutAgenda = meetings.filter(
            meeting => !meeting.hasAgenda
        ).length;

        const trends = meetings.map((meeting, index) => ({
            index: index + 1,
            title: meeting.title,
            department: meeting.department,
            date: meeting.meetingDate,
            meetingCost: meeting.estimatedCost,
            savings: meeting.savedAmount
        }));

        res.status(200).json({
            success: true,
            overview: {
                totalMeetings,
                totalMeetingCost,
                totalSavings,
                reclaimedHours,
                asyncCandidates,
                meetingsWithoutAgenda,
                convertedMeetings: convertedMeetings.length
            },
            trends
        });

    } catch (error) {
        next(error);
    }
};

module.exports = { getAnalytics };
