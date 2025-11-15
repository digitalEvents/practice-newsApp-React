import React, { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import "./CreateArticle.css";

const CreateArticle = () => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [monetization, setMonetization] = useState("free");
    const [media, setMedia] = useState<File | null>(null);

    const navigate = useNavigate();

    const handleSubmit = async () => {
        const formData = new FormData();
        formData.append("title", title);
        formData.append("content", content);
        formData.append("monetization", monetization);
        if (media) formData.append("media", media); // MUST MATCH BACKEND

        await api.post("/articles", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });

        alert("Article Posted Successfully 🎉");
        navigate("/articles");
    };

    return (
        <div className="create-article-page">
            <div className="create-card">

                <h2>Create Article</h2>

                {/* IMAGE PREVIEW + UPLOAD */}
                <div className="upload-container">
                    <img
                        src={
                            media
                                ? URL.createObjectURL(media)
                                : "https://via.placeholder.com/200x150?text=No+Image"
                        }
                        alt="Preview"
                        className="article-preview"
                    />

                    <label className="upload-label">
                        Upload Image
                        <input
                            type="file"
                            hidden
                            accept="image/*"
                            onChange={(e) => setMedia(e.target.files?.[0] || null)}
                        />
                    </label>
                </div>

                {/* FORM FIELDS */}
                <label>Title</label>
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <label>Content</label>
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />

                <label>Monetization</label>
                <select
                    value={monetization}
                    onChange={(e) => setMonetization(e.target.value)}
                >
                    <option value="free">Free</option>
                    <option value="premium">Premium</option>
                </select>

                <button className="post-btn" onClick={handleSubmit}>
                    Post Article
                </button>
            </div>
        </div>
    );
};

export default CreateArticle;
