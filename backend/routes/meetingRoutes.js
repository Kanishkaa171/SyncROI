const express = require("express");

const {
    getMeetings,
    getMeetingById,
    createMeeting,
    convertToAsync
} = require("../controllers/meetingController");

const router = express.Router();

router.get("/", getMeetings);
router.get("/:id", getMeetingById);
router.post("/", createMeeting);
router.patch("/:id/async", convertToAsync);

module.exports = router;