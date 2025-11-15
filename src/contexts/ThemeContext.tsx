import React, { createContext, useState, useEffect } from "react";

type ThemeType = "light" | "dark" | "blue";

interface ThemeContextType {
    theme: ThemeType;
    toggleTheme: (theme: ThemeType) => void;
}

export const ThemeContext = createContext<ThemeContextType>({
    theme: "light",
    toggleTheme: () => { },
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [theme, setTheme] = useState<ThemeType>(() => {
        return (localStorage.getItem("theme") as ThemeType) || "light";
    });

    useEffect(() => {
        document.body.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = (newTheme: ThemeType) => {
        setTheme(newTheme);
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};
