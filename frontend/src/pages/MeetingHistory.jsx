import { useEffect, useState } from "react";
import {
    History,
    Search,
    RefreshCw,
    CalendarDays,
    Users,
    Clock,
    CheckCircle2
} from "lucide-react";

import { getMeetings } from "../services/api";

function MeetingHistory() {
    const [meetings, setMeetings] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchMeetings = async () => {
        try {
            setError("");
            const response = await getMeetings();
            setMeetings(response.meetings || []);
        } catch (err) {
            setError("Unable to load meeting history.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMeetings();
    }, []);

    const formatCurrency = (value) =>
        `₹${Number(value || 0).toLocaleString("en-IN", {
            maximumFractionDigits: 2
        })}`;

    const filteredMeetings = meetings.filter(meeting => {
        const matchesSearch =
            meeting.title.toLowerCase().includes(search.toLowerCase()) ||
            meeting.department.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "all" ||
            meeting.status === filter;

        return matchesSearch && matchesFilter;
    });

    if (loading) {
        return <div className="loading-state">Loading meeting history...</div>;
    }

    return (
        <div className="history-page">

            <div className="page-heading">
                <div>
                    <span className="eyebrow">RECORD MANAGEMENT</span>
                    <h1>Meeting History</h1>
                    <p>
                        Review previously analysed meetings and
                        monitor their conversion status.
                    </p>
                </div>

                <button
                    className="secondary-btn"
                    onClick={fetchMeetings}
                >
                    <RefreshCw size={16} />
                    Refresh Records
                </button>
            </div>

            <div className="history-summary">

                <div className="analytics-card history-stat">
                    <History size={20} />
                    <span>Total Records</span>
                    <h2>{meetings.length}</h2>
                </div>

                <div className="analytics-card history-stat">
                    <Clock size={20} />
                    <span>Pending Meetings</span>
                    <h2>
                        {meetings.filter(m => m.status === "pending").length}
                    </h2>
                </div>

                <div className="analytics-card history-stat">
                    <CheckCircle2 size={20} />
                    <span>Converted Meetings</span>
                    <h2>
                        {meetings.filter(m => m.status === "converted").length}
                    </h2>
                </div>

            </div>

            <section className="analytics-card history-table-card">

                <div className="history-toolbar">

                    <div>
                        <h3>Meeting Records</h3>
                        <p>Complete audit history from your database.</p>
                    </div>

                    <div className="history-controls">

                        <div className="search-box">
                            <Search size={17} />

                            <input
                                type="text"
                                placeholder="Search meetings..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />
                        </div>

                        <select
                            value={filter}
                            onChange={e => setFilter(e.target.value)}
                        >
                            <option value="all">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="converted">Converted</option>
                        </select>

                    </div>

                </div>

                {error && (
                    <div className="form-error">{error}</div>
                )}

                <div className="table-wrapper">

                    <table className="history-table">

                        <thead>
                            <tr>
                                <th>MEETING</th>
                                <th>DEPARTMENT</th>
                                <th>ATTENDEES</th>
                                <th>DURATION</th>
                                <th>ESTIMATED COST</th>
                                <th>STATUS</th>
                                <th>DATE</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredMeetings.map(meeting => (

                                <tr key={meeting._id}>

                                    <td>
                                        <strong>{meeting.title}</strong>
                                    </td>

                                    <td>{meeting.department}</td>

                                    <td>
                                        <span className="table-icon">
                                            <Users size={14} />
                                            {meeting.attendeesCount}
                                        </span>
                                    </td>

                                    <td>
                                        <span className="table-icon">
                                            <Clock size={14} />
                                            {meeting.durationMins} min
                                        </span>
                                    </td>

                                    <td className="cost-cell">
                                        {formatCurrency(meeting.estimatedCost)}
                                    </td>

                                    <td>
                                        <span className={`status-label ${meeting.status}`}>
                                            {meeting.status}
                                        </span>
                                    </td>

                                    <td>
                                        <span className="table-icon">
                                            <CalendarDays size={14} />
                                            {new Date(meeting.createdAt).toLocaleDateString("en-IN")}
                                        </span>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                    {filteredMeetings.length === 0 && (
                        <div className="empty-state">
                            <History size={35} />
                            <h3>No matching records</h3>
                            <p>
                                Meeting records will appear here after
                                you submit an audit.
                            </p>
                        </div>
                    )}

                </div>

                <div className="table-footer">
                    Showing {filteredMeetings.length} of {meetings.length} records
                </div>

            </section>

        </div>
    );
}

export default MeetingHistory;