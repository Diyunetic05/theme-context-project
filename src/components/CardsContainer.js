import React from 'react';
import Card from './Card';
import { useTheme } from '../context/ThemeContext';

const CardsContainer = () => {
    const { isLight } = useTheme();

    const cardData = [
        {
            title: 'Easy Theme Switching',
            description: 'Toggle between light and dark modes with a single click. Changes apply to all components instantly!',
            icon: '🎨'
        },
        {
            title: 'Persistent Storage',
            description: 'Your theme preference is saved in localStorage. It remembers your choice even after refresh!',
            icon: '💾'
        },
        {
            title: 'Context API',
            description: 'Using React Context to share theme state across components without prop drilling.',
            icon: '🪝'
        },
        {
            title: 'Multiple Components',
            description: 'Navbar, Hero, Cards, Footer - all components respond to theme changes automatically.',
            icon: '🧩'
        }
    ];

    const styles = {
        container: {
            padding: '40px 30px',
            maxWidth: '1200px',
            margin: '0 auto',
        },
        grid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px',
        },
        title: {
            textAlign: 'center',
            marginBottom: '30px',
            color: isLight ? '#333' : '#fff',
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>✨ Features of This App</h2>
            <div style={styles.grid}>
                {cardData.map((card, index) => (
                    <Card
                        key={index}
                        title={card.title}
                        description={card.description}
                        icon={card.icon}
                    />
                ))}
            </div>
        </div>
    );
};

export default CardsContainer;