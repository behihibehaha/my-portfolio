import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import ProjectExperience from './sections/ProjectExperience';
import Portfolio from './sections/Portfolio';
import ProfessionalJourney from './sections/ProfessionalJourney';
import Contact from './sections/Contact';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <ProjectExperience />
        <Portfolio />
        <ProfessionalJourney />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
