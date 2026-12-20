import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api"
});

// Get all meetings
export const getMeetings = async () => {
    const response = await API.get("/meetings");
    return response.data;
};

// Create and analyse a meeting
export const createMeeting = async (meetingData) => {
    const response = await API.post("/meetings", meetingData);
    return response.data;
};

// Convert meeting to async
export const convertToAsync = async (id) => {
    const response = await API.patch(`/meetings/${id}/async`);
    return response.data;
};

// Get dashboard analytics
export const getAnalytics = async () => {
    const response = await API.get("/analytics");
    return response.data;
};

export default API;