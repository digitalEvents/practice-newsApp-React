import React, { useEffect, useState } from "react";
import noProfileImage from "../../assets/no_profile_image.png";
import "./Profile.css";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

interface User {
    name: string;
    email: string;
    mobile: number;
    profileImage: string;
    role: string;
}

const Profile = () => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const savedArticles = [
        { title: "Article 1", description: "Short description 1" },
        { title: "Article 2", description: "Short description 2" },
        { title: "Article 3", description: "Short description 3" },
        { title: "Article 4", description: "Short description 4" },
    ];

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setLoading(true);
                const response = await api.get("/auth/profile");
                // console.log("Profile data:", response.data);
                setUser(response.data);
            } catch (err: any) {
                setError(err.response?.data?.message || "Failed to fetch profile");
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const formData = new FormData();
            formData.append("profileImage", file);

            try {
                const response = await api.post("/auth/upload", formData, {
                    headers: { "Content-Type": "multipart/form-data" },
                });
                console.log("Upload success:", response.data);
                setUser((prev) =>
                    prev ? { ...prev, profileImage: response.data.profileImage } : null
                );
            } catch (err: any) {
                console.error("Image upload failed", err);
                alert("Image upload failed. Please try again.");
            }
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    if (loading) return <p>Loading profile...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="profile-page">
            <div className="profile-header-row">
                <h2 className="profile-header">My Profile</h2>

                <div className="profile-header-buttons">
                    <button onClick={() => navigate("/profileEdit")}>Edit Profile</button>

                    <input
                        type="file"
                        id="upload-image"
                        style={{ display: "none" }}
                        onChange={handleImageChange}
                    />

                    <button
                        className="change-password-btn"
                        onClick={() => navigate("/forget-password")}
                    >
                        Change Password
                    </button>

                    <button className="logout-btn" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </div>

            <div className="profile-top">
                <div className="profile-image-container">
                    <img
                        src={user?.profileImage ? user.profileImage : noProfileImage}
                        alt="Profile"
                        className="profile-image"
                    />
                </div>

                <div className="user-info">
                    <p><strong>Name : </strong> {user?.name}</p>
                    <p><strong>Email : </strong> {user?.email}</p>
                    <p><strong>Phone : </strong> {user?.mobile}</p>
                    <p><strong>Role : </strong> {user?.role?.toUpperCase()}</p>
                </div>
            </div>

            <div className="subscription-details">
                <h3>Subscription Details</h3>
                <p>Plan: Premium</p>
                <p>Next Payment: 26 Oct 2025</p>
            </div>

            <div className="saved-articles">
                <h3>Saved Articles</h3>
                <div className="articles-container">
                    {savedArticles.map((article, index) => (
                        <div className="article-card" key={index}>
                            <h4>{article.title}</h4>
                            <p>{article.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Profile;
