import {
    Mail,
    MessageSquare,
    ArrowUpRight,
    Globe,
    Headphones,
    Clock3,
    Send,
    Activity
} from "lucide-react";

import { Link } from "react-router-dom";

function Contact() {
    return (
        <div className="contact-page">

            {/* HERO */}

            <section className="contact-hero">

                <div className="contact-hero-content">

                    <span className="eyebrow">GET IN TOUCH</span>

                    <h1>
                        Let's talk about
                        <br />
                        <span>better collaboration.</span>
                    </h1>

                    <p>
                        Have questions, feedback or ideas about workplace
                        productivity? Connect with us and let's start
                        a meaningful conversation.
                    </p>

                    <div className="contact-hero-note">
                        <MessageSquare size={17} />
                        We're open to questions, feedback and ideas.
                    </div>

                </div>

                <div className="contact-hero-visual">

                    <div className="contact-visual-icon">
                        <Headphones size={34} />
                    </div>

                    <span>LET'S CONNECT</span>

                    <h3>
                        Every good idea
                        starts with a conversation.
                    </h3>

                    <p>
                        Your questions and suggestions help shape
                        better workplace experiences.
                    </p>

                    <div className="contact-visual-bottom">
                        <Activity size={17} />
                        SYNCROI · WORKPLACE INTELLIGENCE
                    </div>

                </div>

            </section>


            {/* CONTACT DETAILS */}

            <section className="contact-layout">

                <div className="contact-information">

                    <span className="eyebrow">
                        CONTACT INFORMATION
                    </span>

                    <h2>
                        How can we
                        help you?
                    </h2>

                    <p className="contact-description">
                        Connect with us for platform enquiries,
                        suggestions and collaboration opportunities.
                    </p>

                    <div className="contact-detail">

                        <div className="contact-icon">
                            <Mail size={21} />
                        </div>

                        <div>
                            <span>Email</span>
                            <a href="mailto:contact@syncroi.com">
                                contact@syncroi.com
                            </a>
                        </div>

                        <ArrowUpRight size={18} />

                    </div>


                    <div className="contact-detail">

                        <div className="contact-icon">
                            <MessageSquare size={21} />
                        </div>

                        <div>
                            <span>Feedback</span>
                            <strong>Ideas & Suggestions</strong>
                        </div>

                    </div>


                    <div className="contact-detail">

                        <div className="contact-icon">
                            <Globe size={21} />
                        </div>

                        <div>
                            <span>Platform</span>
                            <strong>SyncROI Workplace Intelligence</strong>
                        </div>

                    </div>

                </div>


                {/* EMAIL CONTACT CARD */}

                <div className="contact-card">

                    <div className="contact-card-header">
                        <div className="contact-card-icon">
                            <Send size={24} />
                        </div>

                        <span>WE'D LOVE TO HEAR FROM YOU</span>
                    </div>

                    <h2>
                        Have something
                        in mind?
                    </h2>

                    <p>
                        Whether it's a question, a feature suggestion
                        or an opportunity to collaborate, reach out
                        to us directly.
                    </p>

                    <a
                        href="mailto:contact@syncroi.com"
                        className="contact-button"
                    >
                        Send an Email
                        <ArrowUpRight size={18} />
                    </a>

                    <div className="contact-card-footer">
                        <Clock3 size={16} />
                        Reach out whenever you need.
                    </div>

                </div>

            </section>


            {/* BOTTOM CTA */}

            <section className="contact-bottom">

                <div className="contact-bottom-icon">
                    <Activity size={24} />
                </div>

                <span className="eyebrow">SYNCROI</span>

                <h2>
                    Better meetings.
                    <br />
                    Better decisions.
                </h2>

                <p>
                    Understand your meetings, evaluate your resources
                    and make collaboration more intentional.
                </p>

                <Link to="/about" className="contact-about-link">
                    Discover SyncROI
                    <ArrowUpRight size={17} />
                </Link>

            </section>


            {/* SAME FOOTER AS HOMEPAGE */}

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
                            Contact Us <ArrowUpRight size={16} />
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

export default Contact;
