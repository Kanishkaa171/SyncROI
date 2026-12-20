import { useEffect, useState } from "react";
import {
    BrainCircuit,
    Clock,
    Users,
    ArrowRight,
    CheckCircle2,
    RefreshCw,
    AlertCircle
} from "lucide-react";

import {
    getMeetings,
    convertToAsync
} from "../services/api";

function AsyncIntelligence() {
    const [meetings, setMeetings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [converting, setConverting] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchMeetings = async () => {
        try {
            setError("");
            const response = await getMeetings();
            setMeetings(response.meetings || []);
        } catch (err) {
            setError("Unable to load meeting records.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMeetings();
    }, []);

    const candidates = meetings.filter(
        meeting => meeting.isAsyncCandidate
    );

    const pendingCandidates = candidates.filter(
        meeting => meeting.status === "pending"
    );

    const convertedCandidates = candidates.filter(
        meeting => meeting.status === "converted"
    );

    const handleConversion = async (id) => {
        setConverting(id);
        setError("");
        setSuccess("");

        try {
            await convertToAsync(id);

            setSuccess("Meeting successfully converted to async.");
            await fetchMeetings();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to convert this meeting."
            );
        } finally {
            setConverting("");
        }
    };

    const formatCurrency = (value) =>
        `₹${Number(value || 0).toLocaleString("en-IN", {
            maximumFractionDigits: 2
        })}`;

    if (loading) {
        return <div className="loading-state">Loading async intelligence...</div>;
    }

    return (
        <div className="async-page">

            <div className="page-heading">
                <div>
                    <span className="eyebrow">PRODUCTIVITY OPTIMISATION</span>
                    <h1>Async Intelligence</h1>
                    <p>
                        Discover meetings that could be replaced with
                        asynchronous collaboration.
                    </p>
                </div>

                <button
                    className="secondary-btn"
                    onClick={fetchMeetings}
                >
                    <RefreshCw size={16} />
                    Refresh Data
                </button>
            </div>

            <div className="async-overview">

                <div className="analytics-card async-stat">
                    <BrainCircuit size={22} />
                    <span>Identified Opportunities</span>
                    <h2>{candidates.length}</h2>
                </div>

                <div className="analytics-card async-stat">
                    <Clock size={22} />
                    <span>Pending Conversion</span>
                    <h2>{pendingCandidates.length}</h2>
                </div>

                <div className="analytics-card async-stat">
                    <CheckCircle2 size={22} />
                    <span>Converted Meetings</span>
                    <h2>{convertedCandidates.length}</h2>
                </div>

            </div>

            {error && (
                <div className="form-error">
                    <AlertCircle size={17} />
                    {error}
                </div>
            )}

            {success && (
                <div className="result-success">
                    <CheckCircle2 size={17} />
                    {success}
                </div>
            )}

            <section className="analytics-card async-list-card">

                <div className="analytics-card-header">
                    <div>
                        <h3>Async Conversion Opportunities</h3>
                        <p>
                            Meetings identified using SyncROI's
                            configured eligibility rules.
                        </p>
                    </div>

                    <BrainCircuit size={22} />
                </div>

                {candidates.length === 0 ? (

                    <div className="empty-state">
                        <BrainCircuit size={40} />
                        <h3>No opportunities identified</h3>
                        <p>
                            Add meetings through Meeting Audit.
                            Eligible meetings will appear here automatically.
                        </p>
                    </div>

                ) : (

                    <div className="async-meeting-list">

                        {candidates.map(meeting => (

                            <div className="async-meeting" key={meeting._id}>

                                <div className="async-meeting-info">

                                    <div className="async-meeting-icon">
                                        <BrainCircuit size={21} />
                                    </div>

                                    <div>
                                        <h3>{meeting.title}</h3>

                                        <p>
                                            {meeting.department}
                                            <span> • </span>
                                            {meeting.attendeesCount} attendees
                                            <span> • </span>
                                            {meeting.durationMins} minutes
                                        </p>
                                    </div>

                                </div>

                                <div className="async-meeting-cost">
                                    <span>Estimated Cost</span>
                                    <strong>
                                        {formatCurrency(meeting.estimatedCost)}
                                    </strong>
                                </div>

                                <div className="async-meeting-status">
                                    <span className={`status-label ${meeting.status}`}>
                                        {meeting.status}
                                    </span>
                                </div>

                                {meeting.status === "pending" ? (

                                    <button
                                        className="primary-btn conversion-btn"
                                        onClick={() => handleConversion(meeting._id)}
                                        disabled={converting === meeting._id}
                                    >
                                        {converting === meeting._id
                                            ? "Converting..."
                                            : "Convert to Async"}
                                        <ArrowRight size={16} />
                                    </button>

                                ) : (

                                    <div className="converted-label">
                                        <CheckCircle2 size={17} />
                                        Converted
                                    </div>

                                )}

                            </div>

                        ))}

                    </div>

                )}

            </section>

            <div className="async-note">
                <Users size={18} />
                <p>
                    Conversion savings represent estimated avoided meeting
                    costs based on recorded meeting details, not guaranteed
                    cash savings.
                </p>
            </div>

        </div>
    );
}

export default AsyncIntelligence;