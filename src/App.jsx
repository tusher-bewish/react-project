import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './Page/Navbar';
import About from './Page/About';
import Projects from './Page/Projects';
import ScrollToTop from './Page/ScrollToTop'; // ✅ ঠিক পাথ

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop /> {/* ✅ Auto scroll on route change */}
      <Navbar />

      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
