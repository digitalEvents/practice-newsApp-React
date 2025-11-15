// import React from "react";
// import "./Card.css";

// export type CardSize = "small" | "medium" | "large";
// export type CardOrientation = "horizontal" | "vertical";

// interface CardProps {
//     title: string;
//     content: string;
//     size?: CardSize;
//     orientation?: CardOrientation;
// }

// const Card: React.FC<CardProps> = ({
//     title,
//     content,
//     size = "small",
//     orientation = "horizontal",
// }) => {
//     const orientationClass = size === "medium" ? orientation : "";
//     return (
//         <div className={`card ${size} ${orientationClass}`}>
//             <h3>{title}</h3>
//             <p>{content}</p>
//         </div>
//     );
// };

// export default Card;

// import React from "react";
// import "./Card.css";

// export type CardSize = "small" | "medium" | "large";
// export type CardOrientation = "horizontal" | "vertical";

// interface CardProps {
//     title: string;
//     content: string;
//     size?: CardSize;
//     orientation?: CardOrientation;
//     image?: string;
//     onClick?: () => void;
// }

// const Card: React.FC<CardProps> = ({
//     title,
//     content,
//     size = "small",
//     orientation = "horizontal",
//     image,
//     onClick,
// }) => {
//     const orientationClass = size === "medium" ? orientation : "";

//     return (
//         <div
//             className={`card ${size} ${orientationClass}`}
//             onClick={onClick}
//             style={{ cursor: onClick ? "pointer" : "default" }}
//         >
//             {image && (
//                 <img
//                     src={image}
//                     alt={title}
//                     className="card-image"
//                     style={{
//                         width: "100%",
//                         height: "150px",
//                         objectFit: "cover",
//                         borderRadius: "8px",
//                         marginBottom: "10px",
//                         pointerEvents: "none"
//                     }}
//                 />
//             )}

//             <h3>{title}</h3>
//             <p>{content}</p>
//         </div>
//     );
// };

// export default Card;


import React from "react";
import "./Card.css";

export type CardSize = "small" | "medium" | "large";
export type CardOrientation = "horizontal" | "vertical";

interface CardProps {
    title: string;
    content: string;
    size?: CardSize;
    orientation?: CardOrientation;
    image?: string;
    onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
    title,
    content,
    size = "small",
    orientation = "horizontal",
    image,
    onClick
}) => {
    const orientationClass = size === "medium" ? orientation : "";

    return (
        <div className={`card ${size} ${orientationClass}`} onClick={onClick}>
            {image && (
                <img
                    src={image}
                    alt="article"
                    className="card-image"
                />
            )}

            <h3>{title}</h3>
            <p>{content}</p>
        </div>
    );
};

export default Card;
