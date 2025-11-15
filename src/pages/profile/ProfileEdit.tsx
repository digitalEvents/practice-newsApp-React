import React, { useState, useEffect } from "react";
import api from "../../services/api";
import noProfileImage from "../../assets/no_profile_image.png";
import { useNavigate } from "react-router-dom";
import "./ProfileEdit.css";

const ProfileEdit = () => {
    const [user, setUser] = useState<any>(null);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [profileImage, setProfileImage] = useState<File | null>(null);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchProfile = async () => {
            const response = await api.get("/auth/profile");
            setUser(response.data);
            setName(response.data.name);
            setEmail(response.data.email);
            setMobile(response.data.mobile);
        };
        fetchProfile();
    }, []);

    const handleUpdate = async () => {
        const formData = new FormData();
        formData.append("name", name);
        formData.append("email", email);
        formData.append("mobile", mobile);
        if (profileImage) formData.append("profileImage", profileImage);

        await api.post("/auth/updateProfile", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });

        alert("Profile Updated Successfully ✅");
        navigate("/profile");
    };

    return (
        <div className="edit-profile-page">
            <div className="edit-card">
                <div className="edit-header">
                    <span className="close-btn" onClick={() => navigate("/profile")}>×</span>
                    <h2>Edit Profile</h2>
                </div>

                <div className="edit-profile-top">
                    <div className="edit-image-container">
                        <img
                            src={
                                profileImage
                                    ? URL.createObjectURL(profileImage)
                                    : user?.profileImage
                                        ? user.profileImage
                                        : noProfileImage
                            }
                            alt="Profile"
                            className="edit-profile-image"
                        />


                        <label className="upload-label">
                            Upload
                            <input
                                type="file"
                                hidden
                                accept="image/*"
                                onChange={(e) =>
                                    setProfileImage(e.target.files?.[0] || null)
                                }
                            />
                        </label>
                    </div>

                    <div className="edit-info-form">
                        <label>Name</label>
                        <input value={name} onChange={(e) => setName(e.target.value)} />

                        <label>Email</label>
                        <input value={email} onChange={(e) => setEmail(e.target.value)} />

                        <label>Phone</label>
                        <input value={mobile} onChange={(e) => setMobile(e.target.value)} />

                        <button className="save-btn" onClick={handleUpdate}>
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileEdit;
