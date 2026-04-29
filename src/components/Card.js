import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Card = ({ title, description, icon }) => {
    const { isLight } = useTheme();

    const styles = {
        card: {
            backgroundColor: isLight ? 'white' : '#16213e',
            padding: '20px',
            borderRadius: '10px',
            boxShadow: isLight
                ? '0 2px 10px rgba(0,0,0,0.1)'
                : '0 2px 10px rgba(0,0,0,0.3)',
            transition: 'all 0.3s ease',
            color: isLight ? '#333' : '#fff',
        },
        icon: {
            fontSize: '40px',
            marginBottom: '15px',
        },
        title: {
            fontSize: '20px',
            marginBottom: '10px',
        },
        description: {
            fontSize: '14px',
            color: isLight ? '#666' : '#aaa',
            lineHeight: '1.5',
        }
    };

    return (
        <div style={styles.card}>
            <div style={styles.icon}>{icon}</div>
            <h3 style={styles.title}>{title}</h3>
            <p style={styles.description}>{description}</p>
        </div>
    );
};

export default Card;