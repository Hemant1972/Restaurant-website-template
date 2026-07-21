import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import FeaturedDishes from "./components/sections/FeaturedDishes";
import Menu from "./components/sections/Menu";
import SpecialOffers from "./components/sections/SpecialOffers";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Chefs from "./components/sections/Chefs";
import Gallery from "./components/sections/Gallery";
import Testimonials from "./components/sections/Testimonials";
import Reservation from "./components/sections/Reservation";
import Contact from "./components/sections/Contact";
import Faq from "./components/sections/Faq";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/ui/ScrollToTop";

function App() {

  return (

    <>
      <Navbar />
      <Hero />
      <About />
      <FeaturedDishes />
      <Menu />
      <SpecialOffers />
      <WhyChooseUs />
      <Chefs />
      <Gallery />
      <Testimonials />
      <Reservation />
      <Contact />
      <Faq />
      <Footer />
      <ScrollToTop />
    </>

  );

}

export default App;