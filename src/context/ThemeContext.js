import React, { createContext, useState, useContext, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    // Initialize state from localStorage immediately (not in useEffect)
    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        console.log('🎯 Initial theme from localStorage:', savedTheme);
        return savedTheme === 'dark' ? 'dark' : 'light';
    });

    // Apply theme to body IMMEDIATELY when theme changes
    useEffect(() => {
        console.log('🔄 Applying theme to body:', theme);

        if (theme === 'dark') {
            document.body.style.backgroundColor = '#1a1a2e';
            document.body.style.color = '#ffffff';
            document.body.style.transition = 'all 0.3s ease';
        } else {
            document.body.style.backgroundColor = '#ffffff';
            document.body.style.color = '#333333';
            document.body.style.transition = 'all 0.3s ease';
        }

        // Save to localStorage
        localStorage.setItem('theme', theme);
        console.log('💾 Saved to localStorage:', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, isLight: theme === 'light' }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
};

export default ThemeContext;