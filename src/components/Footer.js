import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Footer = () => {
    const { isLight, theme: currentTheme } = useTheme();

    const styles = {
        footer: {
            padding: '30px',
            textAlign: 'center',
            backgroundColor: isLight ? '#f8f9fa' : '#0f3460',
            color: isLight ? '#666' : '#aaa',
            borderTop: isLight ? '1px solid #ddd' : '1px solid #16213e',
            transition: 'all 0.3s ease',
            marginTop: '40px',
        },
        themeInfo: {
            marginTop: '10px',
            fontSize: '14px',
            fontFamily: 'monospace',
        }
    };

    return (
        <div style={styles.footer}>
            <p>© 2024 Theme Context App - Learning React useContext</p>
            <div style={styles.themeInfo}>
                Current Theme: <strong>{currentTheme === 'light' ? '☀️ Light Mode' : '🌙 Dark Mode'}</strong>
                {' '} | Click the button in navbar to toggle!
            </div>
        </div>
    );
};

export default Footer;