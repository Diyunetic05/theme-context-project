import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CardsContainer from './components/CardsContainer';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <Navbar />
        <Hero />
        <CardsContainer />
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;