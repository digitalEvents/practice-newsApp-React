import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import CardGrid from "../../components/Cards/CardGrid";

const ArticlesList: React.FC = () => {
    const [articles, setArticles] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const isSubscribed = user?.subscription?.isSubscribed || false;
    const role = user?.role;

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                const res = await api.get("/articles");
                setArticles(res.data);
            } catch (err) {
                console.log("Error loading articles", err);
            } finally {
                setLoading(false);
            }
        };
        fetchArticles();
    }, []);

    if (loading) return <div style={{ padding: 20 }}>Loading articles...</div>;

    const handleCardClick = (article: any) => {
        if (article.monetization === "paid") {
            if (!isSubscribed && role !== "admin" && role !== "editor") {
                navigate("/subscribe");
                return;
            }
        }
        navigate(`/articles/${article._id}`);
    };
    const backendURL = "http://localhost:8081";

    const cards = articles.map((article) => ({
        id: article._id,
        title: article.title,
        content: article.monetization === "paid" ? "🔒 Paid Article" : "Free Article",
        size: "small",
        orientation: "horizontal",
        image: article.image ? `${backendURL}${article.image}` : null,
        onClick: () => handleCardClick(article),
    }));


    return (
        <div
        >{/* className="auth-container" */}
            <h1>Articles Overview</h1>
            {/* <span className="close-btnn" onClick={() => navigate("/")}>×</span> */}
            <CardGrid cards={cards as unknown as any} />
        </div>
    );
};

export default ArticlesList;
