import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const { theme, toggleTheme, isLight } = useTheme();

    const styles = {
        container: {
            padding: '15px 30px',
            backgroundColor: isLight ? '#f8f9fa' : '#16213e',
            color: isLight ? '#333' : '#fff',
            borderBottom: isLight ? '1px solid #ddd' : '1px solid #0f3460',
            transition: 'all 0.3s ease',
        },
        content: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            maxWidth: '1200px',
            margin: '0 auto',
        },
        logo: {
            fontSize: '24px',
            fontWeight: 'bold',
        },
        navLinks: {
            display: 'flex',
            gap: '30px',
        },
        link: {
            cursor: 'pointer',
            padding: '5px 10px',
            transition: 'all 0.3s ease',
        },
        themeButton: {
            padding: '8px 16px',
            cursor: 'pointer',
            border: 'none',
            borderRadius: '20px',
            backgroundColor: isLight ? '#007bff' : '#f39c12',
            color: 'white',
            fontWeight: 'bold',
            transition: 'all 0.3s ease',
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.content}>
                <div style={styles.logo}>
                    {isLight ? '🌞' : '🌙'} Theme App
                </div>
                <div style={styles.navLinks}>
                    <div style={styles.link}>Home</div>
                    <div style={styles.link}>About</div>
                    <div style={styles.link}>Services</div>
                    <div style={styles.link}>Contact</div>
                </div>
                <button onClick={toggleTheme} style={styles.themeButton}>
                    {isLight ? '🌙 Dark Mode' : '☀️ Light Mode'}
                </button>
            </div>
        </div>
    );
};

export default Navbar;