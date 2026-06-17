import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import OrderLinks from './components/OrderLinks';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <OrderLinks />
        <Menu />
      </main>
      <Footer />
    </>
  );
}

export default App;
