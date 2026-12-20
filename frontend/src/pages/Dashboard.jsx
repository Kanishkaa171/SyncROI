import { useEffect, useState } from "react";

import {
    Wallet,
    TrendingDown,
    Clock,
    BrainCircuit,
    Activity,
    RefreshCw
} from "lucide-react";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend
} from "recharts";

import { getAnalytics } from "../services/api";
import StatCard from "../components/StatCard";


const departmentColors = {
    Engineering: "#00BFFF",
    Design: "#B026FF",
    Sales: "#FF8C00",
    Marketing: "#00C853",
    Product: "#FF1744",
    Operations: "#00E5FF",
    Finance: "#E040FB",
    HR: "#FF1493"
};


const Dashboard = () => {

    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchAnalytics = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getAnalytics();
            setAnalytics(response);

        } catch (err) {
            console.error(err);
            setError("Unable to load dashboard analytics.");

        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchAnalytics();
    }, []);


    if (loading) {
        return <div className="dashboard-loading">Loading dashboard...</div>;
    }

    if (error) {
        return (
            <div className="dashboard-error">
                {error}
                <button onClick={fetchAnalytics}>Retry</button>
            </div>
        );
    }


    const overview = analytics?.overview || {};
    const trends = analytics?.trends || [];


    // Individual meeting records

    const chartData = trends.map((item, index) => ({
        ...item,
        index: index + 1,
        date: new Date(item.date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit"
        })
    }));


    // Department-wise actual audit data

    const departments = [
        ...new Set(trends.map(item => item.department))
    ];

    const departmentCosts = chartData.map(meeting => {

        const row = {
            index: meeting.index,
            title: meeting.title,
            department: meeting.department
        };

        departments.forEach(department => {
            row[department] =
                meeting.department === department
                    ? meeting.meetingCost
                    : null;
        });

        return row;
    });


    return (

        <div className="dashboard-page">

            {/* DASHBOARD HEADER */}

            <div className="dashboard-header">

                <div>
                    <h1>Dashboard</h1>
                    <p>
                        Meeting intelligence and organizational cost insights.
                    </p>
                </div>

                <button
                    className="refresh-btn"
                    onClick={fetchAnalytics}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>

            </div>


            {/* KPI CARDS */}

            <div className="stats-grid">

                <StatCard
                    title="Total Meeting Cost"
                    value={`₹${(overview.totalMeetingCost || 0).toLocaleString("en-IN")}`}
                    icon={Wallet}
                />

                <StatCard
                    title="Estimated Savings"
                    value={`₹${(overview.totalSavings || 0).toLocaleString("en-IN")}`}
                    icon={TrendingDown}
                />

                <StatCard
                    title="Reclaimed Hours"
                    value={`${(overview.reclaimedHours || 0).toFixed(1)} hrs`}
                    icon={Clock}
                />

                <StatCard
                    title="Async Candidates"
                    value={overview.asyncCandidates || 0}
                    icon={BrainCircuit}
                />

            </div>


            {/* MAIN MEETING GRAPH */}

            <div className="main-chart-card">

                <div className="analytics-card-header">

                    <div>
                        <h3>Meeting Cost & Savings</h3>
                        <p>Financial impact of individual audited meetings</p>
                    </div>

                </div>

                {chartData.length > 0 ? (

                    <div className="chart-container">

                        <ResponsiveContainer width="100%" height="100%">

                            <LineChart data={chartData}>

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="#e5e7eb"
                                />

                                <XAxis
                                    dataKey="index"
                                    stroke="#64748b"
                                />

                                <YAxis stroke="#64748b" />

                                <Tooltip
                                    labelFormatter={(label, payload) =>
                                        payload?.[0]?.payload?.title ||
                                        `Meeting ${label}`
                                    }
                                />

                                <Legend />

                                <Line
                                    type="monotone"
                                    dataKey="meetingCost"
                                    name="Meeting Cost"
                                    stroke="#00BFFF"
                                    strokeWidth={3}
                                    dot={{ r: 4 }}
                                    activeDot={{ r: 7 }}
                                    style={{
                                        filter: "drop-shadow(0 0 5px #00BFFF)"
                                    }}
                                />

                                <Line
                                    type="monotone"
                                    dataKey="savings"
                                    name="Estimated Savings"
                                    stroke="#E040FB"
                                    strokeWidth={3}
                                    dot={{ r: 4 }}
                                    activeDot={{ r: 7 }}
                                    style={{
                                        filter: "drop-shadow(0 0 5px #E040FB)"
                                    }}
                                />

                            </LineChart>

                        </ResponsiveContainer>

                    </div>

                ) : (

                    <p>No meeting audits available.</p>

                )}

            </div>


            {/* DEPARTMENT GRAPH + SUMMARY SIDE BY SIDE */}

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(0, 2fr) minmax(260px, 1fr)",
                    gap: "22px",
                    marginTop: "25px",
                    alignItems: "stretch"
                }}
            >

                {/* DEPARTMENT GRAPH */}

                <div className="main-chart-card">

                    <div className="analytics-card-header">

                        <div>
                            <h3>Department Cost Trends</h3>
                            <p>
                                Individual meeting expenditure by department
                            </p>
                        </div>

                    </div>

                    {departmentCosts.length > 0 ? (

                        <div className="chart-container">

                            <ResponsiveContainer width="100%" height="100%">

                                <LineChart data={departmentCosts}>

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        stroke="#e5e7eb"
                                    />

                                    <XAxis
                                        dataKey="index"
                                        stroke="#64748b"
                                    />

                                    <YAxis stroke="#64748b" />

                                    <Tooltip
                                        labelFormatter={(label, payload) =>
                                            payload?.[0]?.payload?.title ||
                                            `Audit ${label}`
                                        }
                                    />

                                    <Legend />

                                    {departments.map(department => (

                                        <Line
                                            key={department}
                                            type="monotone"
                                            dataKey={department}
                                            name={department}
                                            stroke={
                                                departmentColors[department] ||
                                                "#64748b"
                                            }
                                            strokeWidth={3}
                                            dot={{ r: 5 }}
                                            activeDot={{ r: 8 }}
                                            connectNulls
                                            style={{
                                                filter: `drop-shadow(0 0 5px ${
                                                    departmentColors[department] ||
                                                    "#64748b"
                                                })`
                                            }}
                                        />

                                    ))}

                                </LineChart>

                            </ResponsiveContainer>

                        </div>

                    ) : (

                        <p>No department audit records available.</p>

                    )}

                </div>


                {/* MEETING INTELLIGENCE SUMMARY */}

                <div className="dashboard-summary">

                    <div className="summary-header">

                        <Activity size={20} />

                        <h3>Meeting Intelligence</h3>

                    </div>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "12px"
                        }}
                    >

                        <div>
                            <span>Total Audits</span>
                            <h2>{overview.totalMeetings || 0}</h2>
                        </div>

                        <div>
                            <span>Async Converted</span>
                            <h2>{overview.convertedMeetings || 0}</h2>
                        </div>

                        <div>
                            <span>No Agenda</span>
                            <h2>{overview.meetingsWithoutAgenda || 0}</h2>
                        </div>

                        <div>
                            <span>Async Opportunities</span>
                            <h2>{overview.asyncCandidates || 0}</h2>
                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};


export default Dashboard;