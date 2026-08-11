import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-container">

        <a href="/" className="logo">
          {/* POF<span>RENTAL</span> */}
          <motion.img id="Logo"
          src={"./public//assets/cars/AppLogo.png"}
        />
        </a>

        <nav className="desktop-nav">
          <a href="#">Book A Car</a>
          <a href="#cars">Car Listings</a>
          <a href="#">Long Lease</a>
          <a href="#">Chinese Luxury Cars</a>
          <a href="#">Car Disposal</a>
          <a href="#">Car Care</a>
          <a href="#">Offers</a>
        </nav>

        <div className="nav-right">
          <a href="tel:+9715499572555" className="phone">
            <Phone size={17} />
            +971 54 995 7255
          </a>

          <button
            className="menu-btn"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
               <a href="#">Book A Car</a>
          <a href="#cars">Car Listings</a>
          <a href="#">Long Lease</a>
          <a href="#">Chinese Luxury Cars</a>
          <a href="#">Car Disposal</a>
          <a href="#">Car Care</a>
          <a href="#">Offers</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}