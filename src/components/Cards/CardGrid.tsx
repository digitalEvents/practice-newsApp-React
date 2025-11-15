// import React from "react";
// import "./CardGrid.css";
// import type { CardSize } from "./Card";
// import Card from "./Card";

// interface CardItem {
//     id: number;
//     title: string;
//     content: string;
//     size?: CardSize;
//     orientation?: "horizontal" | "vertical";
// }

// interface CardGridProps {
//     cards: CardItem[];
// }

// const CardGrid: React.FC<CardGridProps> = ({ cards }) => {
//     return (
//         <div className="grid-container">
//             {cards.map((card) => (
//                 <Card
//                     key={card.id}
//                     title={card.title}
//                     content={card.content}
//                     size={card.size}
//                     orientation={card.orientation}
//                 />
//             ))}
//         </div>
//     );
// };

// export default CardGrid;

// import React from "react";
// import "./CardGrid.css";
// import type { CardSize } from "./Card";
// import Card from "./Card";

// interface CardItem {
//     id: number;
//     title: string;
//     content: string;
//     size?: CardSize;
//     orientation?: "horizontal" | "vertical";
//     image?: string;
//     onClick?: () => void;   // ✅ Add this
// }

// interface CardGridProps {
//     cards: CardItem[];
// }

// const CardGrid: React.FC<CardGridProps> = ({ cards }) => {
//     return (
//         <div className="grid-container">
//             {cards.map((card) => (
//                 <Card
//                     key={card.id}
//                     title={card.title}
//                     content={card.content}
//                     size={card.size}
//                     orientation={card.orientation}
//                     image={card.image}
//                     onClick={card.onClick}
//                 />
//             ))}
//         </div>
//     );
// };

// export default CardGrid;

import React from "react";
import "./CardGrid.css";
import type { CardSize } from "./Card";
import Card from "./Card";

interface CardItem {
    id: number;
    title: string;
    content: string;
    size?: CardSize;
    orientation?: "horizontal" | "vertical";
    image?: string;       // <-- ADD THIS
    onClick?: () => void; // <-- ADD THIS
}

interface CardGridProps {
    cards: CardItem[];
}

const CardGrid: React.FC<CardGridProps> = ({ cards }) => {
    return (
        <div className="grid-container">
            {cards.map((card) => (
                <Card
                    key={card.id}
                    title={card.title}
                    content={card.content}
                    size={card.size}
                    orientation={card.orientation}
                    image={card.image}         // <-- PASS IMAGE
                    onClick={card.onClick}     // <-- PASS CLICK HANDLER
                />
            ))}
        </div>
    );
};

export default CardGrid;
