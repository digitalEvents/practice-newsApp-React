import React from "react";
import "./Subscribe.css";

const Subscribe = () => {
    const plans = [
        {
            title: "Basic",
            price: "$9.99",
            features: [
                "Unlimited article access",
                "Daily news digests",
                "Standard email support",
                "Access to community forums",
            ],
        },
        {
            title: "Premium",
            price: "$19.99",
            features: [
                "All Basic features included",
                "Ad-free experience",
                "Exclusive editor insights",
                "Premium customer support",
                "Early access to new features",
                "Offline reading",
            ],
        },
        {
            title: "Pro",
            price: "$29.99",
            features: [
                "All Premium features included",
                "Personalized news feed",
                "Dedicated account manager",
                "Advanced analytics (Editor role)",
                "Priority content submission (Editor role)",
                "Multi-device sync",
            ],
        },
    ];

    return (
        <div className="subscribe-page">
            <h2 className="subscribe-title">Choose Your Subscription Plan</h2>
            <div className="plans-container">
                {plans.map((plan) => (
                    <div
                        key={plan.title}
                        className="plan-card"
                    >
                        <h3 className="plan-title">{plan.title}</h3>
                        <p className="plan-price" > {plan.price}</p>
                        <p className="plan-duration">per month</p>
                        <hr className="divider" />
                        <ul className="plan-features">
                            {plan.features.map((feature, index) => (
                                <li key={index}>✔ {feature}</li>
                            ))}
                        </ul>
                        <button className="subscribe-btn">Subscribe Now</button>
                    </div>
                ))
                }
            </div >
        </div >
    );
};

export default Subscribe;


// import React, { useState } from "react";
// import api from "../../services/api";
// import { useNavigate } from "react-router-dom";

// const Subscribe: React.FC = () => {
//     const [message, setMessage] = useState("");
//     const navigate = useNavigate();

//     const handleSubscribe = async () => {
//         try {
//             const res = await api.post("/subscription/subscribe");
//             setMessage("Subscribed successfully!");
//             const localUser = JSON.parse(localStorage.getItem("user") || "{}");
//             localUser.subscription = res.data.subscription || { isSubscribed: true };
//             localStorage.setItem("user", JSON.stringify(localUser));
//             // backend update role fields? also update role storage if changed
//             setTimeout(() => navigate("/"), 1000);
//         } catch (err: any) {
//             setMessage(err.response?.data?.message || "Subscription failed");
//         }
//     };

//     return (
//         <div style={{ padding: 20 }}>
//             <h2>Subscribe</h2>
//             <p>Subscribe to access paid articles.</p>
//             <button onClick={handleSubscribe}>Subscribe (simulate)</button>
//             {message && <p>{message}</p>}
//         </div>
//     );
// };

// export default Subscribe;
