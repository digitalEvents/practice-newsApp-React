
// import { BrowserRouter } from 'react-router-dom';
// import './style.css'
// import React from 'react';
// import AppNavigation from './navigation/AppNavigation';
// import Layout from './components/Layout/Layout';
// import { AuthProvider } from './contexts/AuthContext';

// const App = () => {
//     return (
//         <AuthProvider>
//             <BrowserRouter>
//                 <Layout children={undefined} />
//                 <AppNavigation />
//             </BrowserRouter>
//         </AuthProvider>
//     );
// }

// export default App;
import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppNavigation from "./navigation/AppNavigation";
import Layout from "./components/Layout/Layout";
import { ThemeProvider } from "./contexts/ThemeContext";
import "./style.css";

const App = () => {
    return (
        <ThemeProvider>
            <BrowserRouter>
                <Layout>
                    <AppNavigation />
                </Layout>
            </BrowserRouter>
        </ThemeProvider>
    );
};

export default App;
