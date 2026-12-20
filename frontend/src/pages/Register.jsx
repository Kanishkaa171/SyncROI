import { useState } from "react";
import { Mail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import "./Login.css";

export default function Register() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        companyName: "",
        industry: "",
        teamSize: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch("http://localhost:5000/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Registration failed");
            }

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            window.location.assign("/");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleRegister = async (credentialResponse) => {
        setError("");

        try {
            const response = await fetch("http://localhost:5000/api/auth/google", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    credential: credentialResponse.credential
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Google signup failed");
            }

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            window.location.assign("/");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">

                <h1>SyncROI</h1>
                <p className="auth-subtitle">
                    Smarter meetings. Better returns.
                </p>

                <h2>Create account</h2>
                <p>Get started with your workspace</p>

                <GoogleLogin
                    onSuccess={handleGoogleRegister}
                    onError={() => setError("Google signup failed")}
                />

                <div className="auth-divider">
                    <span>OR REGISTER WITH EMAIL</span>
                </div>

                <form onSubmit={handleRegister}>

                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />

                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="name@company.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Create password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />

                    <label>Company Name</label>
                    <input
                        type="text"
                        name="companyName"
                        placeholder="Enter company name"
                        value={form.companyName}
                        onChange={handleChange}
                        required
                    />

                    <label>Industry</label>
                    <select
                        name="industry"
                        value={form.industry}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select industry</option>
                        <option value="Technology">Technology</option>
                        <option value="Finance">Finance</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Education">Education</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Other">Other</option>
                    </select>

                    <label>Team Size</label>
                    <select
                        name="teamSize"
                        value={form.teamSize}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select team size</option>
                        <option value="1-10">1-10</option>
                        <option value="11-50">11-50</option>
                        <option value="51-200">51-200</option>
                        <option value="201-500">201-500</option>
                        <option value="500+">500+</option>
                    </select>

                    {error && <p className="auth-error">{error}</p>}

                    <button
                        type="submit"
                        className="continue-btn"
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                        {!loading && <ArrowRight size={17} />}
                    </button>

                </form>

                <p className="auth-footer">
                    Already have an account?{" "}
                    <Link to="/login">Sign in</Link>
                </p>

            </div>
        </div>
    );
}