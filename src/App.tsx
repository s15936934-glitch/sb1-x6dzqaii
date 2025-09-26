import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import VapiPhoneWidget from './components/VapiWidget';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProgramsPage from './pages/ProgramsPage';
import ResourcesPage from './pages/ResourcesPage';

function App() {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
        </Routes>
        
        {/* Vapi AI Phone Widget - positioned on the right side */}
        <VapiPhoneWidget />
      </div>
    </Router>
  );
}

export default App;