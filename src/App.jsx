import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Contact from './components/Contact';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <main className="min-h-screen bg-[#050505] text-white relative overflow-hidden">
      {/* حاوية القسم النشط بأنيميشن انتقال سينمائي */}
      <div key={activeSection} className="animate-section">
        {activeSection === 'home' && <Home setActiveSection={setActiveSection} />}
        {activeSection === 'about' && <About setActiveSection={setActiveSection} />}
        {activeSection === 'services' && <Services setActiveSection={setActiveSection} />}
        {activeSection === 'skills' && <Skills />}
        {activeSection === 'projects' && <Projects />}
        {activeSection === 'blog' && <Blog />}
        {activeSection === 'contact' && <Contact />}
      </div>

      {/* الناف بار السفلي */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
    </main>
  );
}

export default App;