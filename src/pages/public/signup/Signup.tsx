// import React, { useState } from "react";
// import "./Signup.css";
// import { useNavigate } from "react-router-dom";
// import api from "../../../services/api";
// import logo from "../../../assets/logo1.png";

// const Signup: React.FC = () => {
//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const navigate = useNavigate();

//     const handleLogoClick = () => {
//         navigate("/");
//     };

//     const handleSignup = async (e: React.FormEvent) => {
//         e.preventDefault();
//         try {
//             await api.post("/auth/signup", { name, email, password });
//             alert("Signup successful!");
//             navigate("/login");
//         } catch (error: any) {
//             alert(error.response?.data?.message || "Signup failed");
//         }
//     };

//     return (
//         <header className="signup">
//             <div className="signup-top">
//                 <div className="signup-logo" onClick={handleLogoClick} style={{ cursor: "pointer" }}>
//                     <img src={logo} alt="SURYA" />
//                     <h1>SURYA</h1>
//                 </div>
//             </div>
//             <div className="auth-container">
//                 <h2>Create Account</h2>
//                 <form onSubmit={handleSignup}>
//                     <input
//                         type="text"
//                         placeholder="Full Name"
//                         value={name}
//                         onChange={(e) => setName(e.target.value)}
//                         required
//                     />

//                     <input
//                         type="email"
//                         placeholder="Email address"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         required
//                     />

//                     <input
//                         type="password"
//                         placeholder="Password"
//                         value={password}
//                         onChange={(e) => setPassword(e.target.value)}
//                         required
//                     />

//                     <button type="submit">Sign Up</button>
//                 </form>
//                 <p>
//                     Already have an account? <a href="/login">Login</a>
//                 </p>
//             </div>
//         </header>
//     );
// };

// export default Signup;
// import React, { useState } from "react";
// import "./Signup.css";
// import { useNavigate } from "react-router-dom";
// import api from "../../../services/api";
// import logo from "../../../assets/logo1.png";

// const Signup: React.FC = () => {
//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [mobile, setMobile] = useState("");
//     const [password, setPassword] = useState("");
//     const [agree, setAgree] = useState(true);
//     const [message, setMessage] = useState<{ text: string; type: "success" | "error" | "" }>({
//         text: "",
//         type: "",
//     });
//     const navigate = useNavigate();

//     const handleLogoClick = () => {
//         navigate("/");
//     };

//     const handleSignup = async (e: React.FormEvent) => {
//         e.preventDefault();
//         try {
//             await api.post("/auth/signup", { name, email, mobile, password });

//             // ✅ Success popup
//             setMessage({ text: "Signup successful! Redirecting to login...", type: "success" });

//             setTimeout(() => {
//                 navigate("/login");
//                 setMessage({ text: "", type: "" });
//             }, 1500);
//         } catch (error: any) {
//             // Check for duplicate email or number
//             const msg = error.response?.data?.message || "";
//             let errorMsg = "Signup failed. Try again.";

//             if (
//                 msg.toLowerCase().includes("email already exists") ||
//                 msg.toLowerCase().includes("mobile already exists")
//             ) {
//                 errorMsg =
//                     "This email or mobile number is already registered. Please use a different one.";
//             }

//             setMessage({ text: errorMsg, type: "error" });
//             setTimeout(() => setMessage({ text: "", type: "" }), 3000);
//         }
//     };

//     return (
//         <header className="signup">
//             <div className="signup-top">
//                 <div
//                     className="signup-logo"
//                     onClick={handleLogoClick}
//                     style={{ cursor: "pointer" }}
//                 >
//                     <img src={logo} alt="SURYA" />
//                     <h1>SURYA</h1>
//                 </div>
//             </div>

//             <div className="auth-container">
//                 <h2>Create Account</h2>
//                 <form onSubmit={handleSignup}>
//                     <input
//                         type="text"
//                         placeholder="Full Name"
//                         value={name}
//                         onChange={(e) => setName(e.target.value)}
//                         required
//                     />

//                     <input
//                         type="email"
//                         placeholder="Email address"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         required
//                     />

//                     <input
//                         type="text"
//                         placeholder="Mobile number"
//                         value={mobile}
//                         onChange={(e) => setMobile(e.target.value)}
//                         required
//                     />

//                     <input
//                         type="password"
//                         placeholder="Password"
//                         value={password}
//                         onChange={(e) => setPassword(e.target.value)}
//                         required
//                     />

//                     <label className="agree-checkbox">
//                         <input
//                             type="checkbox"
//                             checked={agree}
//                             onChange={() => setAgree(!agree)}
//                         />
//                         <span>
//                             I agree to receive updates and exclusive offers from <b>SURYA</b>. I can opt out at any time.
//                         </span>
//                     </label>
//                     <button type="submit">Sign Up</button>
//                 </form>
//                 <p>
//                     Already have an account? <a href="/login">Login</a>
//                 </p>
//             </div>

//             {/* ✅ Popup Message */}
//             {message.text && (
//                 <div className={`popup-message ${message.type}`}>
//                     {message.text}
//                 </div>
//             )}
//         </header>
//     );
// };

// export default Signup;
import React, { useState } from "react";
import "./Signup.css";
import { useNavigate } from "react-router-dom";
import api from "../../../services/api";
import logo from "../../../assets/logo1.png";

const Signup: React.FC = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");

    // ✅ Default role set to "user" so backend never receives empty string
    const [role, setRole] = useState("user");

    const [agree, setAgree] = useState(true);
    const [message, setMessage] = useState<{ text: string; type: "success" | "error" | "" }>({
        text: "",
        type: "",
    });

    const navigate = useNavigate();

    const handleLogoClick = () => {
        navigate("/");
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const payload = { name, email, mobile, password, role };
            console.log("SIGNUP PAYLOAD:", payload);

            await api.post("/auth/signup", payload);

            setMessage({
                text: "Signup successful! Redirecting to login...",
                type: "success",
            });

            setTimeout(() => {
                navigate("/login");
                setMessage({ text: "", type: "" });
            }, 1500);
        } catch (error: any) {
            console.error("SIGNUP ERROR:", error);

            const msg = error.response?.data?.message || "";
            let errorMsg = "Signup failed. Try again.";

            if (
                msg.toLowerCase().includes("already") ||
                msg.toLowerCase().includes("exist") ||
                msg.toLowerCase().includes("duplicate") ||
                msg.toLowerCase().includes("used")
            ) {
                errorMsg = "This email or mobile number is already registered.";
            }

            setMessage({ text: errorMsg, type: "error" });
            setTimeout(() => setMessage({ text: "", type: "" }), 3000);
        }
    };

    return (
        <header className="signup">
            <div className="signup-top">
                <div
                    className="signup-logo"
                    onClick={handleLogoClick}
                    style={{ cursor: "pointer" }}
                >
                    <img src={logo} alt="SURYA" />
                    <h1>SURYA</h1>
                </div>
            </div>

            <div className="auth-container">
                <h2>Create Account</h2>
                <span className="close-btnn" onClick={() => navigate("/")}>×</span>

                <form onSubmit={handleSignup}>
                    {/* NAME */}
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    {/* EMAIL */}
                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    {/* MOBILE */}
                    <input
                        type="text"
                        placeholder="Mobile number"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        required
                    />

                    {/* PASSWORD */}
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {/* ROLE (Styled like inputs) */}
                    <select
                        name="role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        required
                        className="input-select"
                    >
                        <option value="user">User</option>
                        <option value="writer">Writer</option>
                        <option value="editor">Editor</option>
                        <option value="admin">Admin</option>
                    </select>

                    {/* AGREEMENT */}
                    <label className="agree-checkbox">
                        <input
                            type="checkbox"
                            checked={agree}
                            onChange={() => setAgree(!agree)}
                        />
                        <span>
                            I agree to receive updates and exclusive offers from{" "}
                            <b>SURYA</b>. I can opt out at any time.
                        </span>
                    </label>

                    <button type="submit">Sign Up</button>
                </form>

                <p>
                    Already have an account? <a href="/login">Login</a>
                </p>
            </div>

            {/* Popup Message */}
            {message.text && (
                <div className={`popup-message ${message.type}`}>
                    {message.text}
                </div>
            )}
        </header>
    );
};

export default Signup;
