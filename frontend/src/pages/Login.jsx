import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { Mail, Phone, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";

export default function Login() {
    const [method, setMethod] = useState("email");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleGoogleLogin = async (response) => {
        try {
            setLoading(true);

            const result = await axios.post(
                "http://localhost:5000/api/auth/google",
                { credential: response.credential }
            );

            localStorage.setItem("token", result.data.token);
            localStorage.setItem("user", JSON.stringify(result.data.user));

            window.location.assign("/");

        } catch (error) {
            console.error(error);
            alert("Google login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleEmailLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const result = await axios.post(
                "http://localhost:5000/api/auth/login",
                { email, password }
            );

            localStorage.setItem("token", result.data.token);
            localStorage.setItem("user", JSON.stringify(result.data.user));

            window.location.assign("/");

        } catch (error) {
            alert(error.response?.data?.message || "Login failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">

                <h1>SyncROI</h1>
                <p className="auth-subtitle">
                    Smarter meetings. Better returns.
                </p>

                <h2>Welcome back</h2>
                <p>Sign in to your workspace</p>

                <div className="google-btn">
                    <GoogleLogin
                        onSuccess={handleGoogleLogin}
                        onError={() => alert("Google login failed")}
                        width="320"
                    />
                </div>

                <div className="auth-divider">
                    <span>OR CONTINUE WITH</span>
                </div>

                <div className="auth-tabs">
                    <button
                        className={method === "email" ? "active" : ""}
                        onClick={() => setMethod("email")}
                    >
                        <Mail size={17} /> Email
                    </button>

                    <button
                        className={method === "phone" ? "active" : ""}
                        onClick={() => setMethod("phone")}
                    >
                        <Phone size={17} /> Phone
                    </button>
                </div>

                {method === "email" ? (
                    <form onSubmit={handleEmailLogin}>
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="name@company.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button className="continue-btn" disabled={loading}>
                            {loading ? "Signing in..." : "Sign In"}
                            <ArrowRight size={17} />
                        </button>
                    </form>
                ) : (
                    <>
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            placeholder="+91 XXXXX XXXXX"
                        />

                        <button className="continue-btn" disabled>
                            Phone login coming soon
                        </button>
                    </>
                )}

                <p className="auth-footer">
                    Don't have an account?{" "}
                    <Link to="/register">Create account</Link>
                </p>

            </div>
        </div>
    );
}