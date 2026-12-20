import {
    Activity,
    BrainCircuit,
    Clock3,
    TrendingUp,
    Users,
    Target,
    BarChart3,
    Lightbulb,
    ArrowRight,
    ShieldCheck,
    Workflow
} from "lucide-react";

import { Link } from "react-router-dom";

function About() {

    const principles = [
        {
            icon: Clock3,
            title: "Time Has Value",
            description:
                "Meetings consume employee time. Understanding their duration and participation helps organisations evaluate how that time is being used."
        },
        {
            icon: BrainCircuit,
            title: "Intelligence Over Guesswork",
            description:
                "SyncROI uses meeting information and defined analysis rules to identify patterns and potential opportunities for improvement."
        },
        {
            icon: TrendingUp,
            title: "Decisions Through Data",
            description:
                "Clear cost estimates and performance trends help teams make more informed decisions about workplace collaboration."
        }
    ];

    const capabilities = [
        {
            icon: BarChart3,
            title: "Financial Visibility",
            description:
                "Estimate meeting expenditure using participant count, duration and hourly employee rates."
        },
        {
            icon: Workflow,
            title: "Async Opportunities",
            description:
                "Identify suitable repetitive meetings that could be handled through asynchronous updates."
        },
        {
            icon: Activity,
            title: "Performance Tracking",
            description:
                "Explore meeting trends, departmental patterns and estimated resource recovery."
        }
    ];

    return (
        <div className="about-page">

            {/* ABOUT HERO */}

            <section className="about-hero">

                <div className="about-hero-content">

                    <span className="eyebrow">
                        ABOUT SYNCROI
                    </span>

                    <h1>
                        Making every
                        <br />
                        meeting <span>count.</span>
                    </h1>

                    <p>
                        SyncROI is a workplace intelligence platform
                        designed to help organisations understand meeting
                        expenditure, identify collaboration inefficiencies
                        and make better use of employee time.
                    </p>

                    <Link to="/#how-it-works" className="about-hero-link">
                        Discover how it works
                        <ArrowRight size={17} />
                    </Link>

                </div>

                <div className="about-hero-visual">

                    <div className="about-visual-heading">
                        <Activity size={19} />
                        <span>THE SYNCROI APPROACH</span>
                    </div>

                    <div className="about-visual-center">
                        <div className="about-main-icon">
                            <Target size={34} />
                        </div>

                        <h3>Smarter Collaboration</h3>

                        <p>
                            Turning meeting activity into actionable insights.
                        </p>
                    </div>

                    <div className="about-visual-stats">

                        <div>
                            <Clock3 size={20} />
                            <span>Time</span>
                        </div>

                        <div>
                            <BrainCircuit size={20} />
                            <span>Intelligence</span>
                        </div>

                        <div>
                            <TrendingUp size={20} />
                            <span>ROI Insights</span>
                        </div>

                    </div>

                </div>

            </section>


            {/* OUR PURPOSE */}

            <section className="about-purpose">

                <div className="about-section-label">
                    <span className="eyebrow">OUR PURPOSE</span>
                    <h2>
                        Meetings should create value,
                        not just consume time.
                    </h2>
                </div>

                <div className="about-purpose-text">

                    <p>
                        Organisations conduct meetings every day to
                        coordinate teams, exchange information and make
                        decisions. However, the time and financial resources
                        involved are not always easy to evaluate.
                    </p>

                    <p>
                        SyncROI brings visibility to this process. It helps
                        teams examine meeting costs, recognise repetitive
                        discussions and explore opportunities for more
                        efficient collaboration.
                    </p>

                </div>

            </section>


            {/* CORE PRINCIPLES */}

            <section className="about-principles">

                <div className="about-heading">

                    <span className="eyebrow">WHAT WE BELIEVE</span>

                    <h2>
                        Three principles behind SyncROI.
                    </h2>

                    <p>
                        A practical approach to understanding how teams
                        spend their time.
                    </p>

                </div>

                <div className="about-principle-grid">

                    {principles.map((item, index) => {

                        const Icon = item.icon;

                        return (
                            <div className="about-principle-card" key={item.title}>

                                <div className="about-card-top">
                                    <div className="about-icon-box">
                                        <Icon size={24} />
                                    </div>

                                    <span>0{index + 1}</span>
                                </div>

                                <h3>{item.title}</h3>

                                <p>{item.description}</p>

                            </div>
                        );

                    })}

                </div>

            </section>


            {/* PLATFORM CAPABILITIES */}

            <section className="about-capabilities">

                <div className="about-heading">

                    <span className="eyebrow">THE PLATFORM</span>

                    <h2>
                        What SyncROI helps you understand.
                    </h2>

                </div>

                <div className="about-capability-list">

                    {capabilities.map((item, index) => {

                        const Icon = item.icon;

                        return (
                            <div className="about-capability" key={item.title}>

                                <div className="about-capability-number">
                                    0{index + 1}
                                </div>

                                <div className="about-capability-icon">
                                    <Icon size={25} />
                                </div>

                                <div className="about-capability-content">
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>

                                <ArrowRight size={20} className="about-capability-arrow" />

                            </div>
                        );

                    })}

                </div>

            </section>


            {/* WORKFLOW */}

            <section className="about-workflow">

                <div className="about-heading">

                    <span className="eyebrow">OUR WORKFLOW</span>

                    <h2>
                        From meeting data
                        <br />
                        to better decisions.
                    </h2>

                </div>

                <div className="about-flow">

                    <div className="about-flow-step">
                        <Users size={23} />
                        <span>Meeting Details</span>
                    </div>

                    <ArrowRight size={19} />

                    <div className="about-flow-step">
                        <BarChart3 size={23} />
                        <span>Cost Analysis</span>
                    </div>

                    <ArrowRight size={19} />

                    <div className="about-flow-step">
                        <Lightbulb size={23} />
                        <span>Opportunity Detection</span>
                    </div>

                    <ArrowRight size={19} />

                    <div className="about-flow-step">
                        <TrendingUp size={23} />
                        <span>ROI Insights</span>
                    </div>

                </div>

            </section>


            {/* FINAL SECTION */}

            <section className="about-final">

                <div className="about-final-icon">
                    <ShieldCheck size={27} />
                </div>

                <h2>
                    Better visibility.
                    <br />
                    More informed decisions.
                </h2>

                <p>
                    Understand your meetings. Evaluate your resources.
                    Build a more intentional way of working.
                </p>

                <Link to="/register" className="about-final-button">
                    Explore SyncROI
                    <ArrowRight size={17} />
                </Link>

            </section>


            {/* FOOTER */}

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

export default About;