import Hero from './sections/Hero';
import About from './sections/About';
import Work from './sections/Work';
import Stats from './sections/Stats';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Work />
      <Stats />
      <Contact />
      <Footer />
    </main>
  );
}
