import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
// import Stats from "./components/Stats/Stats";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import FAQ from "./components/FAQ/FAQ";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Doctors from "./components/Doctors/Doctors";

import Testimonials from "./components/Testimonials/Testimonials";

function App() {
  return (
    <>
  <Navbar />

  <section id="home">
    <Hero />
  </section>

  <section id="about">
    <About />
  </section>

  <section id="services">
    <Services />
  </section>

  <section id="doctors">
    <Doctors />
  </section>

  <section id="testimonials">
    <Testimonials />
  </section>

  <section id="faq">
    <FAQ />
  </section>

  <section id="contact">
    <Contact />
  </section>

  <Footer />
</>
  );
}
export default App;