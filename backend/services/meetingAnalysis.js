// Calculate the financial cost of a meeting
const calculateMeetingCost = (attendees, duration, hourlyRate) => {
    return Number(
        (attendees * hourlyRate * (duration / 60)).toFixed(2)
    );
};


// Check whether the meeting has a meaningful agenda
const analyzeAgenda = (agenda) => {
    return agenda.trim().length >= 15;
};


// Identify meetings that can be replaced with async communication
const detectAsyncCandidate = (title, duration) => {

    const asyncKeywords = [
        "status",
        "sync",
        "update",
        "standup",
        "check-in",
        "check in"
    ];

    const normalizedTitle = title.toLowerCase();

    const hasKeyword = asyncKeywords.some(keyword =>
        normalizedTitle.includes(keyword)
    );

    return duration <= 30 && hasKeyword;
};


// Estimate focus disruption
const calculateFocusDisruption = (attendees) => {
    const recoveryTimePerPerson = 20;

    return attendees * recoveryTimePerPerson;
};


// Analyse an entire meeting
const analyzeMeeting = (meetingData) => {

    const {
        title,
        attendeesCount,
        durationMins,
        hourlyRate = 1200,
        agenda = ""
    } = meetingData;


    const estimatedCost = calculateMeetingCost(
        attendeesCount,
        durationMins,
        hourlyRate
    );


    const hasAgenda = analyzeAgenda(agenda);


    const isAsyncCandidate = detectAsyncCandidate(
        title,
        durationMins
    );


    const focusDisruptionMins = calculateFocusDisruption(
        attendeesCount
    );


    return {
        estimatedCost,
        hasAgenda,
        isAsyncCandidate,
        focusDisruptionMins
    };

};


module.exports = {
    analyzeMeeting,
    calculateMeetingCost,
    analyzeAgenda,
    detectAsyncCandidate,
    calculateFocusDisruption
};