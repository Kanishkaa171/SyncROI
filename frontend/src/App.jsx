import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import "./App.css";
import "./index.css";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import MeetingAudit from "./pages/MeetingAudit";
import AsyncIntelligence from "./pages/AsyncIntelligence";
import MeetingHistory from "./pages/MeetingHistory";
import Contact from "./pages/Contact";

// Layout for authenticated pages
function AppLayout({ children }) {
    return (
        <div className="app-layout">
            <Sidebar />

            <main className="main-content">
                <Navbar />

                <div className="page-content">
                    {children}
                </div>
            </main>
        </div>
    );
}

// Protect pages that require login
function ProtectedPage({ children }) {
    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return <AppLayout>{children}</AppLayout>;
}

// Homepage layout changes depending on login status
function HomePage() {
    const token = localStorage.getItem("token");

    if (token) {
        return (
            <AppLayout>
                <Home />
            </AppLayout>
        );
    }

    return (
        <>
            <Navbar />
            <Home />
        </>
    );
}

// Contact page works for both public and logged-in users
function ContactPage() {
    const token = localStorage.getItem("token");

    if (token) {
        return (
            <AppLayout>
                <Contact />
            </AppLayout>
        );
    }

    return (
        <>
            <Navbar />
            <Contact />
        </>
    );
}

function AboutPage() {
    const token = localStorage.getItem("token");

    if (token) {
        return (
            <AppLayout>
                <About />
            </AppLayout>
        );
    }

    return (
        <>
            <Navbar />
            <About />
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />} />

                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedPage>
                            <Dashboard />
                        </ProtectedPage>
                    }
                />

                <Route
                    path="/audit"
                    element={
                        <ProtectedPage>
                            <MeetingAudit />
                        </ProtectedPage>
                    }
                />

                <Route
                    path="/async"
                    element={
                        <ProtectedPage>
                            <AsyncIntelligence />
                        </ProtectedPage>
                    }
                />

                <Route
                    path="/history"
                    element={
                        <ProtectedPage>
                            <MeetingHistory />
                        </ProtectedPage>
                    }
                />

                <Route path="/contact" element={<ContactPage />} />
                <Route path="/about" element={<AboutPage />} />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;