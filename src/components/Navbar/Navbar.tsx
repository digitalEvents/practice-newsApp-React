import React, { useContext, useEffect, useState } from "react";
import { Search, Menu, ChevronRight, X, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/logo1.png";
import noProfileImage from "../../assets/no_profile_image.png";
import "./Navbar.css";
import { ThemeContext } from "../../contexts/ThemeContext";
import api from "../../services/api";

const Navbar: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredPages, setFilteredPages] = useState<{ name: string; path: string }[]>([]);
    const [menuOpen, setMenuOpen] = useState(false);
    const [user, setUser] = useState<any>(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();
    const { theme, toggleTheme } = useContext(ThemeContext);

    const regions = [
        { name: "Local", path: "/local" },
        { name: "India", path: "/india" },
        { name: "World", path: "/world" },
        { name: "Article", path: "/articles" },
    ];

    const topics = [
        { name: "Lifestyle", path: "/lifestyle" },
        { name: "Business", path: "/business" },
        { name: "Finance", path: "/finance" },
        { name: "Sports", path: "/sports" },
        { name: "Politics", path: "/politics" },
        { name: "Technology", path: "/technology" },
        { name: "Entertainment", path: "/entertainment" },
    ];

    const pages = [...regions, ...topics];

    useEffect(() => {
        if (searchTerm.trim() === "") {
            setFilteredPages([]);
        } else {
            const results = pages.filter((page) =>
                page.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredPages(results);
        }
    }, [searchTerm]);

    useEffect(() => {
        const token = localStorage.getItem("token");
        setIsLoggedIn(!!token);

        // try to load user from localStorage first
        const localUser = localStorage.getItem("user");
        if (localUser) {
            setUser(JSON.parse(localUser));
        }

        // If token present but user not in localStorage, fetch profile
        if (token && !localUser) {
            api
                .get("/auth/profile")
                .then((res) => {
                    setUser(res.data);
                    localStorage.setItem("user", JSON.stringify(res.data));
                    if (res.data.role) localStorage.setItem("role", res.data.role);
                })
                .catch(() => {
                    // invalid token
                    localStorage.removeItem("token");
                    localStorage.removeItem("role");
                    localStorage.removeItem("user");
                    setIsLoggedIn(false);
                    setUser(null);
                });
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("user");
        localStorage.setItem("theme", "light");
        toggleTheme("light");
        setIsLoggedIn(false);
        navigate("/login");
    };

    const role = localStorage.getItem("role");

    return (
        <header className="navbar">
            <div className="navbar-top">
                <div className="navbar-logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
                    <img src={logo} alt="SURYA" />
                    <h1>SURYA</h1>
                </div>

                <div className="navbar-search">
                    <Search className="icon" />
                    <input
                        type="text"
                        placeholder="Search articles..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && searchTerm.trim()) {
                                const found = pages.find((p) => p.name.toLowerCase() === searchTerm.toLowerCase());
                                if (found) navigate(found.path);
                                else alert("No matching page found.");
                                setSearchTerm("");
                                setFilteredPages([]);
                            }
                        }}
                    />
                    {searchTerm && (
                        <X
                            className="clear-icon"
                            size={18}
                            onClick={() => {
                                setSearchTerm("");
                                setFilteredPages([]);
                            }}
                        />
                    )}

                    {filteredPages.length > 0 && (
                        <ul className="search-dropdown">
                            {filteredPages.map((page) => (
                                <li
                                    key={page.name}
                                    onClick={() => {
                                        navigate(page.path);
                                        setSearchTerm("");
                                        setFilteredPages([]);
                                    }}
                                >
                                    {page.name}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className="navbar-right">
                    <Link to="/subscribe" className="nav-link-btn">
                        Subscribe
                    </Link>

                    {role === "editor" || role === "admin" ? (
                        <Link to="/create-article" className="nav-link-btn">
                            Create Article
                        </Link>
                    ) : null}

                    <Menu className="icon menu-icon" onClick={() => setMenuOpen(true)} />
                </div>
            </div>

            <nav className="navbar-links">
                {regions.map((r) => (
                    <Link key={r.name} to={r.path} className="nav-item">
                        {r.name}
                    </Link>
                ))}
                {topics.map((t) => (
                    <Link key={t.name} to={t.path} className="nav-item">
                        {t.name}
                    </Link>
                ))}
            </nav>

            {menuOpen && (
                <div className="menu-overlay" onClick={() => setMenuOpen(false)}>
                    <div className="menu-panel" onClick={(e) => e.stopPropagation()}>
                        <div className="menu-header">
                            <div
                                className="menu-header-left"
                                onClick={() => {
                                    if (isLoggedIn) navigate("/profile");
                                    else navigate("/login");
                                    setMenuOpen(false);
                                }}
                                style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
                            >
                                <img
                                    src={(user && user.profileImage) || noProfileImage}
                                    alt="Profile"
                                    className="profile-icon"
                                    style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover" }}
                                />
                                <h3 style={{ margin: 0, color: "var(--accent-color)" }}>
                                    {isLoggedIn && user ? user.name : "Sign In"}
                                </h3>
                            </div>

                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                {isLoggedIn && (
                                    <div className="theme-toggle">
                                        <button className={`theme-btn ${theme === "light" ? "active" : ""}`} onClick={() => toggleTheme("light")} title="Light Mode">☀️</button>
                                        <button className={`theme-btn ${theme === "dark" ? "active" : ""}`} onClick={() => toggleTheme("dark")} title="Dark Mode">🌙</button>
                                        <button className={`theme-btn ${theme === "blue" ? "active" : ""}`} onClick={() => toggleTheme("blue")} title="Blue Mode">💙</button>
                                    </div>
                                )}
                                <X size={24} className="close-icon" onClick={() => setMenuOpen(false)} />
                            </div>
                        </div>

                        <div className="menu-section">
                            <h4>Regions</h4>
                            <ul>
                                {regions.map((region) => (
                                    <li key={region.name}>
                                        <Link to={region.path} onClick={() => setMenuOpen(false)}>
                                            {region.name} <ChevronRight size={14} />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="menu-section">
                            <h4>Topics</h4>
                            <ul>
                                {topics.map((topic) => (
                                    <li key={topic.name}>
                                        <Link to={topic.path} onClick={() => setMenuOpen(false)}>
                                            {topic.name} <ChevronRight size={14} />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {isLoggedIn ? (
                            <div className="logout-section">
                                <div className="logout-btnn" onClick={() => { handleLogout(); setMenuOpen(false); }}>
                                    <LogOut size={18} style={{ marginRight: 8 }} /> Logout
                                </div>
                            </div>
                        ) : (
                            <div style={{ padding: 12 }}>
                                <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;