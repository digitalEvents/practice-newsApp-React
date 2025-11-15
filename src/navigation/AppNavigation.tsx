import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "../pages/public/login/Login";
import Signup from "../pages/public/signup/Signup";
import Local from "../pages/local/Local";
import Homepage from "../pages/home/Homepage";
import Technology from "../pages/technology/Technology";
import Sports from "../pages/sports/Sports";
import Politics from "../pages/politics/Politics";
import ForgetPassword from "../pages/public/forgetPassword/ForgetPassword";
import Themes from "../themes/Themes";
import Profile from "../pages/profile/Profile";
import Subscribe from "../pages/subscribe/Subscribe";
import ProfileEdit from "../pages/profile/ProfileEdit";
import ArticlesList from "../pages/articles/ArticlesList";
import ArticleDetail from "../pages/articles/ArticleDetail";
import CreateArticle from "../pages/articles/CreateArticle";
import ProtectedRoute from "../components/ProtectedRoute";
import EditArticle from "../pages/articles/EditArticle";

const AppNavigation = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forget-password" element={<ForgetPassword />} />
            <Route path="/local" element={<Local />} />
            <Route path="/politics" element={<Politics />} />
            <Route path="/sports" element={<Sports />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/profileEdit" element={<ProfileEdit />} />
            <Route path="/subscribe" element={<Subscribe />} />
            <Route path="/themes" element={<Themes />} />
            <Route path="/articles" element={<ArticlesList />} />
            <Route path="/articles/:id" element={<ArticleDetail />} />
            <Route path="/articles/edit/:id" element={<EditArticle />} />

            <Route
                path="/create-article"
                element={
                    <ProtectedRoute allowedRoles={["editor", "admin"]}>
                        <CreateArticle />
                    </ProtectedRoute>
                }
            />

            <Route path="/" element={<Homepage />} />
        </Routes>
    );
};

export default AppNavigation;