import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserCircle, ChevronDown, LogOut } from "lucide-react";

function Navbar() {
    const navigate = useNavigate();
    const [profileOpen, setProfileOpen] = useState(false);

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const isLoggedIn = !!token;
    const userName = user?.name || user?.email || "User";

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setProfileOpen(false);
        navigate("/");
        window.location.reload();
    };

    return (
        <header className="navbar">

            <Link to="/" className="navbar-brand">
                SyncROI
            </Link>

            <nav className="navbar-links">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
            </nav>

            <div className="navbar-actions">

                {!isLoggedIn ? (
                    <>
                        <Link to="/login" className="navbar-login">
                            Login
                        </Link>

                        <Link to="/register" className="navbar-register">
                            Register
                        </Link>
                    </>
                ) : (
                    <div className="profile-container">

                        <button
                            className="profile-button"
                            onClick={() => setProfileOpen(!profileOpen)}
                        >
                            <UserCircle size={21} />

                            <span>{userName}</span>

                            <ChevronDown size={16} />
                        </button>

                        {profileOpen && (
                            <div className="profile-dropdown">

                                <div className="profile-info">
                                    <strong>{userName}</strong>
                                    <small>{user?.email}</small>
                                </div>

                                <Link
                                    to="/dashboard"
                                    onClick={() => setProfileOpen(false)}
                                >
                                    Dashboard
                                </Link>

                                <button onClick={handleLogout}>
                                    <LogOut size={16} />
                                    Sign Out
                                </button>

                            </div>
                        )}

                    </div>
                )}

            </div>

        </header>
    );
}

export default Navbar;