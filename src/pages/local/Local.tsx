import React from "react";
import CardGrid from "../../components/Cards/CardGrid";

const Local: React.FC = () => {
    const dashboardCards = [
        { id: 1, title: "News 1", content: "Short update", size: "small" },
        { id: 2, title: "News 2", content: "Another short update", size: "small" },
        { id: 3, title: "Feature", content: "Detailed medium article (horizontal layout).", size: "medium", orientation: "horizontal" },
        { id: 4, title: "Spotlight", content: "In-depth large story that spans both width and height (2×2).", size: "large" },
        { id: 5, title: "News 3", content: "Small local piece.", size: "small" },
        { id: 6, title: "News 4", content: "Quick note", size: "small" },
        { id: 7, title: "Opinion", content: "Medium-length analysis (vertical layout).", size: "medium", orientation: "vertical" },
    ];

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px",
            }}
        >
            <h1>Local News Overview</h1>
            <CardGrid cards={dashboardCards as unknown as any} />
        </div>
    );
};

export default Local;
