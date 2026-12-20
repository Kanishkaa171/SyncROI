import { useState } from "react";
import {
    ClipboardList,
    IndianRupee,
    Users,
    Clock,
    CheckCircle2,
    AlertCircle,
    BrainCircuit
} from "lucide-react";

import { createMeeting } from "../services/api";

function MeetingAudit() {
    const [formData, setFormData] = useState({
        title: "",
        department: "Engineering",
        attendeesCount: "",
        durationMins: "",
        hourlyRate: 1200,
        agenda: "",
        meetingDate: new Date().toISOString().split("T")[0],
    });

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");
        setResult(null);

        try {
            const meetingData = {
                ...formData,
                attendeesCount: Number(formData.attendeesCount),
                durationMins: Number(formData.durationMins),
                hourlyRate: Number(formData.hourlyRate)
            };

            const response = await createMeeting(meetingData);

            setResult(response.meeting);

            setFormData({
                title: "",
                department: "Engineering",
                attendeesCount: "",
                durationMins: "",
                hourlyRate: 1200,
                agenda: ""
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to analyse meeting. Check your backend connection."
            );
        } finally {
            setLoading(false);
        }
    };

    const formatCurrency = (value) =>
        `₹${Number(value || 0).toLocaleString("en-IN", {
            maximumFractionDigits: 2
        })}`;

    return (
        <div className="audit-page">

            <div className="page-heading">
                <div>
                    <span className="eyebrow">MEETING INTELLIGENCE</span>
                    <h1>Meeting Audit</h1>
                    <p>
                        Analyse meeting expenditure and identify
                        opportunities for better collaboration.
                    </p>
                </div>
            </div>

            <div className="audit-layout">

                <section className="analytics-card audit-form-card">

                    <div className="form-heading">
                        <div className="feature-icon">
                            <ClipboardList size={22} />
                        </div>

                        <div>
                            <h2>Meeting Information</h2>
                            <p>Enter the details to generate an audit.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label>Meeting Title</label>
                            <input
                                type="text"
                                name="title"
                                placeholder="e.g. Weekly Engineering Standup"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Department</label>
                            <select
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                required
                            >
                                <option>Engineering</option>
                                <option>Design</option>
                                <option>Product</option>
                                <option>Marketing</option>
                                <option>Human Resources</option>
                                <option>Finance</option>
                                <option>Operations</option>
                                <option>Sales</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Meeting Date</label>
                            <input
                                type="date"
                                name="meetingDate"
                                value={formData.meetingDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-row">

                            <div className="form-group">
                                <label>
                                    <Users size={15} />
                                    Number of Attendees
                                </label>

                                <input
                                    type="number"
                                    name="attendeesCount"
                                    min="1"
                                    step="1"
                                    placeholder="e.g. 8"
                                    value={formData.attendeesCount}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>
                                    <Clock size={15} />
                                    Duration (minutes)
                                </label>

                                <input
                                    type="number"
                                    name="durationMins"
                                    min="1"
                                    step="1"
                                    placeholder="e.g. 30"
                                    value={formData.durationMins}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        <div className="form-group">
                            <label>
                                <IndianRupee size={15} />
                                Hourly Rate per Attendee (₹)
                            </label>

                            <input
                                type="number"
                                name="hourlyRate"
                                min="0"
                                step="0.01"
                                value={formData.hourlyRate}
                                onChange={handleChange}
                                required
                            />

                            <small>
                                Default rate is an illustrative estimate.
                                Adjust it to match your organisation's assumptions.
                            </small>
                        </div>

                        <div className="form-group">
                            <label>Meeting Agenda</label>

                            <textarea
                                name="agenda"
                                rows="5"
                                placeholder="Describe the meeting objectives and discussion points..."
                                value={formData.agenda}
                                onChange={handleChange}
                            />

                            <small>
                                A meaningful agenda should contain at least
                                15 characters.
                            </small>
                        </div>

                        {error && (
                            <div className="form-error">
                                <AlertCircle size={17} />
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="primary-btn submit-btn"
                            disabled={loading}
                        >
                            {loading ? "Analysing Meeting..." : "Analyse Meeting"}
                        </button>

                    </form>

                </section>

                <section className="analytics-card audit-result-card">

                    <div className="analytics-card-header">
                        <div>
                            <h3>Audit Results</h3>
                            <p>Meeting intelligence report</p>
                        </div>

                        <BrainCircuit size={22} />
                    </div>

                    {!result ? (

                        <div className="result-placeholder">
                            <ClipboardList size={42} />

                            <h3>Awaiting Analysis</h3>

                            <p>
                                Submit your meeting information to
                                generate a detailed cost and
                                productivity assessment.
                            </p>
                        </div>

                    ) : (

                        <div className="result-content">

                            <div className="result-success">
                                <CheckCircle2 size={18} />
                                Meeting successfully analysed and saved.
                            </div>

                            <div className="result-cost">
                                <span>Estimated Meeting Cost</span>
                                <h2>{formatCurrency(result.estimatedCost)}</h2>
                            </div>

                            <div className="result-metric">
                                <span>Agenda Quality</span>
                                <strong>
                                    {result.hasAgenda ? "Adequate" : "Needs Improvement"}
                                </strong>
                            </div>

                            <div className="result-metric">
                                <span>Async Eligibility</span>
                                <strong>
                                    {result.isAsyncCandidate ? "Eligible" : "Not Eligible"}
                                </strong>
                            </div>

                            <div className="result-metric">
                                <span>Estimated Focus Recovery</span>
                                <strong>{result.focusDisruptionMins} minutes</strong>
                            </div>

                            <div className="result-explanation">
                                <h4>Analysis Insight</h4>

                                <p>
                                    {result.isAsyncCandidate
                                        ? "This meeting matches SyncROI's criteria for an asynchronous alternative. Consider replacing it with a written update."
                                        : "This meeting does not currently match the configured async-candidate criteria."}
                                </p>
                            </div>

                        </div>

                    )}

                </section>

            </div>

        </div>
    );
}

export default MeetingAudit;