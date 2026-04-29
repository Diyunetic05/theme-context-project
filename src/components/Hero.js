import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Hero = () => {
    const { isLight } = useTheme();

    const styles = {
        container: {
            padding: '80px 30px',
            textAlign: 'center',
            backgroundColor: isLight ? '#e9ecef' : '#0f3460',
            transition: 'all 0.3s ease',
        },
        title: {
            fontSize: '48px',
            marginBottom: '20px',
            color: isLight ? '#333' : '#fff',
        },
        subtitle: {
            fontSize: '20px',
            marginBottom: '30px',
            color: isLight ? '#666' : '#ccc',
        },
        button: {
            padding: '12px 30px',
            fontSize: '18px',
            cursor: 'pointer',
            border: 'none',
            borderRadius: '5px',
            backgroundColor: isLight ? '#007bff' : '#e67e22',
            color: 'white',
            transition: 'all 0.3s ease',
        }
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>
                {isLight ? '☀️ Light Mode Active' : '🌙 Dark Mode Active'}
            </h1>
            <p style={styles.subtitle}>
                {isLight
                    ? 'Enjoying the bright side? Toggle to dark mode!'
                    : 'Dark mode is easier on the eyes. Toggle to light mode!'}
            </p>
            <button style={styles.button}>
                Learn More
            </button>
        </div>
    );
};

export default Hero;