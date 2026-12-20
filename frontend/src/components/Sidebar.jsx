import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    ClipboardList,
    BrainCircuit,
    History,
    Home,
    Mail
} from "lucide-react";

function Sidebar() {
    const menuItems = [
        { name: "Home", path: "/", icon: Home },
        { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
        { name: "Meeting Audit", path: "/audit", icon: ClipboardList },
        { name: "Async Intelligence", path: "/async", icon: BrainCircuit },
        { name: "Meeting History", path: "/history", icon: History },
        { name: "Contact", path: "/contact", icon: Mail }
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <h2>SyncROI<span>.</span></h2>
                <p>MEETING INTELLIGENCE</p>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/"}
                            className={({ isActive }) =>
                                isActive ? "nav-item active" : "nav-item"
                            }
                        >
                            <Icon size={19} />
                            <span>{item.name}</span>
                        </NavLink>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                <span className="status-dot"></span>
                System Operational
            </div>
        </aside>
    );
}

export default Sidebar;