import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./assets/components/Navbar";
import Footer from "./assets/components/Footer";
import Home from "./assets/pages/Home";
import About from "./assets/pages/About";
import Services from "./assets/pages/Services";
import Portfolio from "./assets/pages/Portfolio";
import Contact from "./assets/pages/Contact";
import QuoteRequest from "./assets/pages/QuoteRequest";
import Booking from "./assets/pages/Booking";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/quote" element={<QuoteRequest />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;