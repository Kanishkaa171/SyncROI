import { useNavigate, Link } from "react-router-dom";

import {
    ArrowRight,
    ArrowDown,
    Activity,
    Clock3,
    TrendingDown,
    BrainCircuit,
    ShieldCheck,
    BarChart3,
    Users,
    FileSearch,
    RefreshCw,
    ChartNoAxesCombined,
    Zap,
    Target,
    CalendarCheck,
    CircleDollarSign
} from "lucide-react";

function Home() {
    const navigate = useNavigate();

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const isLoggedIn = !!token;

    const userName =
        user?.name?.split(" ")[0] ||
        user?.email?.split("@")[0] ||
        "there";

    const steps = [
        {
            icon: CalendarCheck,
            number: "01",
            title: "Record Meetings",
            description:
                "Add meeting details, including participants, duration and department."
        },
        {
            icon: CircleDollarSign,
            number: "02",
            title: "Analyse Costs",
            description:
                "Calculate estimated meeting expenditure using attendance and hourly rates."
        },
        {
            icon: BrainCircuit,
            number: "03",
            title: "Find Opportunities",
            description:
                "Identify repetitive meetings that could work better asynchronously."
        },
        {
            icon: ChartNoAxesCombined,
            number: "04",
            title: "Track Performance",
            description:
                "Monitor estimated savings, reclaimed hours and departmental trends."
        }
    ];

    const features = [
        {
            icon: Clock3,
            title: "Meeting Cost Analysis",
            description:
                "Understand the estimated financial cost of meetings through attendance, duration and employee hourly rates."
        },
        {
            icon: TrendingDown,
            title: "Resource Optimisation",
            description:
                "Identify unnecessary meeting expenditure and track estimated savings from alternative collaboration methods."
        },
        {
            icon: BrainCircuit,
            title: "Async Intelligence",
            description:
                "Discover short, repetitive meetings that could be replaced with asynchronous communication."
        },
        {
            icon: BarChart3,
            title: "Performance Analytics",
            description:
                "Explore departmental expenditure, meeting patterns and estimated reclaimed employee-hours."
        }
    ];

    return (
        <div className="home-page">

            {/* HERO SECTION */}

            <section className="home-hero-v2">

                <div className="hero-content-v2">

                    <div className="hero-badge">
                        <Activity size={14} />
                        WORKPLACE INTELLIGENCE PLATFORM
                    </div>

                    <h1>
                        Your Meetings.
                        <br />
                        Your Resources.
                        <br />
                        <span>Your ROI.</span>
                    </h1>

                    <p>
                        Every meeting consumes valuable employee time.
                        SyncROI transforms meeting activity into financial
                        insights, helping organisations make smarter
                        collaboration decisions.
                    </p>

                    <div className="hero-actions">

                        {isLoggedIn ? (
                            <h3 className="welcome-message">
                                Welcome back, {userName}!
                            </h3>
                        ) : (
                            <button
                                className="primary-btn"
                                onClick={() => navigate("/register")}
                            >
                                GET STARTED
                                <ArrowRight size={18} />
                            </button>
                        )}

                        <span className="hero-trust">
                            <ShieldCheck size={16} />
                            Data-driven meeting intelligence
                        </span>

                    </div>

                </div>

                {/* HERO INSIGHTS CARD */}

                <div className="hero-visual-v2">

                    <div className="hero-visual-top">
                        <span>
                            <Activity size={15} />
                            SYNCROI INSIGHTS
                        </span>

                        <span className="live-indicator">
                            ● PLATFORM OVERVIEW
                        </span>
                    </div>

                    <div className="hero-visual-main">

                        <span className="visual-label">
                            MEETING INTELLIGENCE
                        </span>

                        <h2>Time is a resource.</h2>

                        <p>
                            Understand where your organisation spends it.
                        </p>

                        <div className="visual-metric">
                            <div>
                                <span>Meeting expenditure</span>
                                <strong>Cost Analysis</strong>
                            </div>
                            <Clock3 size={25} />
                        </div>

                        <div className="visual-metric">
                            <div>
                                <span>Efficiency opportunities</span>
                                <strong>Async Intelligence</strong>
                            </div>
                            <Zap size={25} />
                        </div>

                        <div className="visual-metric">
                            <div>
                                <span>Business insights</span>
                                <strong>Performance Trends</strong>
                            </div>
                            <ChartNoAxesCombined size={25} />
                        </div>

                    </div>

                    <div className="visual-bottom">
                        <Target size={17} />
                        BETTER MEETINGS. SMARTER RESOURCE ALLOCATION.
                    </div>

                </div>

            </section>


            {/* HOW IT WORKS */}

            <section className="home-section home-workflow" id="how-it-works">

                <div className="section-heading">

                    <div>
                        <span className="eyebrow">HOW IT WORKS</span>

                        <h2>
                            From meetings
                            <br />
                            to measurable insights.
                        </h2>
                    </div>

                    <p>
                        Four simple steps to understand meeting expenditure,
                        discover opportunities and make better workplace decisions.
                    </p>

                </div>


                <div className="workflow-container">

                    {steps.map((step, index) => {

                        const Icon = step.icon;

                        return (
                            <div className="workflow-item" key={step.number}>

                                <div className="workflow-card">

                                    <div className="workflow-card-top">
                                        <span>{step.number}</span>
                                        <Icon size={25} />
                                    </div>

                                    <h3>{step.title}</h3>

                                    <p>{step.description}</p>

                                </div>

                                {index !== steps.length - 1 && (
                                    <div className="workflow-connector">
                                        <ArrowRight size={21} />
                                    </div>
                                )}

                            </div>
                        );

                    })}

                </div>

                <div className="workflow-mobile-arrow">
                    <ArrowDown size={20} />
                </div>

            </section>


            {/* FEATURES */}

            <section className="home-section home-features" id="features">

                <div className="section-heading">

                    <div>
                        <span className="eyebrow">CORE CAPABILITIES</span>

                        <h2>
                            Better visibility.
                            <br />
                            Smarter decisions.
                        </h2>
                    </div>

                    <p>
                        Everything organisations need to understand their
                        meeting culture and make informed resource decisions.
                    </p>

                </div>


                <div className="feature-grid">

                    {features.map((feature, index) => {

                        const Icon = feature.icon;

                        return (
                            <div className="feature-card home-card-v2" key={feature.title}>

                                <div className="feature-card-top">
                                    <div className="feature-icon">
                                        <Icon size={23} />
                                    </div>

                                    <span>0{index + 1}</span>
                                </div>

                                <h3>{feature.title}</h3>

                                <p>{feature.description}</p>

                            </div>
                        );

                    })}

                </div>

            </section>


            {/* VALUE SECTION */}

            <section className="home-value-section">

                <div className="value-icon">
                    <Activity size={27} />
                </div>

                <div className="value-content">

                    <span className="eyebrow">
                        THE SYNCROI APPROACH
                    </span>

                    <h2>
                        Less unnecessary coordination.
                        <br />
                        More meaningful work.
                    </h2>

                    <p>
                        Make every collaboration decision count.
                        Understand where employee time goes and discover
                        opportunities to use it more effectively.
                    </p>

                </div>

                {!isLoggedIn && (
                    <button
                        className="primary-btn"
                        onClick={() => navigate("/register")}
                    >
                        START NOW
                        <ArrowRight size={18} />
                    </button>
                )}

            </section>


            {/* LARGE SAAS FOOTER */}

                <footer className="home-footer">

                    <div className="footer-main">

                        <div className="footer-brand">

                            <Link to="/" className="footer-logo">
                                SyncROI<span>.</span>
                            </Link>

                            <p>
                                Workplace intelligence for smarter meetings,
                                better resource allocation and more meaningful work.
                            </p>

                            <div className="footer-brand-tag">
                                <Activity size={15} />
                                MEETING INTELLIGENCE PLATFORM
                            </div>

                        </div>


                        <div className="footer-column">
                            <h4>PLATFORM</h4>
                            <Link to="/dashboard">Dashboard</Link>
                            <Link to="/audit">Meeting Audit</Link>
                            <Link to="/async">Async Intelligence</Link>
                            <Link to="/history">Meeting History</Link>
                        </div>


                        <div className="footer-column">
                            <h4>EXPLORE</h4>
                            <Link to="/">Home</Link>
                            <a href="/#how-it-works">How It Works</a>
                            <a href="/#features">Features</a>
                            <Link to="/about">About SyncROI</Link>
                        </div>


                        <div className="footer-column">
                            <h4>ACCOUNT</h4>
                            <Link to="/login">Sign In</Link>
                            <Link to="/register">Create Account</Link>
                            <Link to="/contact">Contact Us</Link>
                        </div>


                        <div className="footer-contact">

                            <h4>LET'S CONNECT</h4>

                            <p>
                                Have questions about SyncROI?
                                Get in touch with us.
                            </p>

                            <Link to="/contact" className="footer-contact-link">
                                Contact Us <ArrowRight size={16} />
                            </Link>

                        </div>

                    </div>


                    <div className="footer-bottom">

                        <span>© 2026 SyncROI. All rights reserved.</span>

                        <span>Built for smarter workplaces.</span>

                        <Link to="/">Back to top ↑</Link>

                    </div>

                </footer>
                        </div>
                    );
                }

export default Home;