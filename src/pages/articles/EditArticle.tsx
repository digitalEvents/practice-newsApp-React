import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";

const EditArticle: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [article, setArticle] = useState<any>({
        title: "",
        description: "",
        content: "",
        image: null,
    });
    const [previewImage, setPreviewImage] = useState<File | null>(null);

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                const res = await api.get(`/articles/${id}`);
                setArticle(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchArticle();
    }, [id]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setArticle({ ...article, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) {
            setPreviewImage(e.target.files[0]);
        }
    };

    const handleUpdate = async () => {
        try {
            const formData = new FormData();
            formData.append("title", article.title);
            formData.append("description", article.description);
            formData.append("content", article.content);
            if (previewImage) formData.append("image", previewImage);

            await api.put(`/articles/${id}`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            navigate(`/articles/${id}`);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="edit-article-page">
            <div className="edit-card">
                <div className="edit-header">
                    <span className="close-btn" onClick={() => navigate(`/articles/${id}`)}>×</span>
                    <h2>Edit Article</h2>
                </div>

                <div className="edit-article-top">
                    <div className="edit-image-container">
                        <img
                            src={
                                previewImage
                                    ? URL.createObjectURL(previewImage)
                                    : article.image
                                        ? `http://localhost:8081${article.image}`
                                        : "/default_article_image.png"
                            }
                            alt="Article"
                            className="edit-article-image"
                        />

                        <label className="upload-label">
                            Upload Image
                            <input
                                type="file"
                                hidden
                                accept="image/*"
                                onChange={handleImageChange}
                            />
                        </label>
                    </div>

                    <div className="edit-info-form">
                        <label>Title</label>
                        <input
                            name="title"
                            value={article.title}
                            onChange={handleChange}
                        />

                        <label>Description</label>
                        <textarea
                            name="description"
                            value={article.description}
                            onChange={handleChange}
                            rows={3}
                        />

                        <label>Content</label>
                        <textarea
                            name="content"
                            value={article.content}
                            onChange={handleChange}
                            rows={8}
                        />

                        <button className="save-btn" onClick={handleUpdate}>
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditArticle;
