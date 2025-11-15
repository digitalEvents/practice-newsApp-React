import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";

const ArticleDetail: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [article, setArticle] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await api.get(`/articles/${id}`);
                setArticle(res.data);
            } catch (err: any) {
                setError(err.response?.data?.message || "Cannot load article");
            }
        };
        fetch();
    }, [id]);

    if (error)
        return (
            <div style={{ textAlign: "center", marginTop: "50px" }}>
                <p>{error}</p>
                <button
                    onClick={() => navigate("/subscribe")}
                    style={{
                        padding: "8px 16px",
                        borderRadius: "5px",
                        border: "none",
                        cursor: "pointer",
                        backgroundColor: "#007BFF",
                        color: "#fff",
                    }}
                >
                    Subscribe to read
                </button>
            </div>
        );

    if (!article) return <div style={{ textAlign: "center" }}>Loading...</div>;

    return (
        <div
            style={{
                maxWidth: "800px",
                margin: "30px auto",
                padding: "20px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                borderRadius: "12px",
                backgroundColor: "#fff",
                position: "relative", // important for absolute close button
            }}
        >
            {/* CLOSE BUTTON INSIDE CARD */}
            <span
                onClick={() => navigate("/articles")}
                style={{
                    position: "absolute",
                    top: "15px",
                    right: "15px",
                    cursor: "pointer",
                    fontSize: "1.5rem",
                    fontWeight: "bold",
                    // color: "#555",
                    backgroundColor: "#eee",
                    borderRadius: "50%",
                    width: "30px",
                    height: "30px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                }}
            >
                ×
            </span>

            <h1 style={{ marginTop: 0 }}>{article.title}</h1>

            {article.image && (
                <img
                    src={`http://localhost:8081${article.image}`}
                    alt="Article Cover"
                    style={{
                        width: "100%",
                        maxHeight: "350px",
                        objectFit: "cover",
                        borderRadius: "12px",
                        margin: "15px 0",
                    }}
                />
            )}

            <small style={{ color: "#555" }}>By {article.author?.name || "Unknown"}</small>

            <p style={{ marginTop: "15px", lineHeight: "1.7", color: "#333" }}>{article.content}</p>

            {(user.role === "admin" || user.role === "editor") && (
                <button
                    onClick={() => navigate(`/articles/edit/${article._id}`)}
                    style={{
                        padding: "8px 16px",
                        marginTop: "20px",
                        backgroundColor: "#28a745",
                        color: "#fff",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                    }}
                >
                    Edit Article
                </button>
            )}
        </div>
    );
};

export default ArticleDetail;
