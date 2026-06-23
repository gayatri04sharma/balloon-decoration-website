import { useState } from "react";
import {Link} from "react-router-dom"
import { Menu, X } from "lucide-react";
import logo from "../images/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F7F2EC]/95 backdrop-blur-md border-b border-[#E8DED5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="happy wala decoration logo"
              className="h-15 w-auto"
            />

            <div>
              
              
            </div>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((item,index) => (
              <Link
                key={index}
                to={item.path}
                className="text-[#1F1F1F] font-medium hover:text-[#C8A97E] transition duration-300"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Button */}
          <div className="hidden lg:block">
            <a href="https://wa.me/+919098574648"
               target="_blank"
               rel="noopner noreferrer"
               className="bg-[#C8A97E] hover:bg-[#B89166] text-white px-7 py-3 rounded-full transition duration-300 shadow-md">
            
              Book Now
           
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-[#1F1F1F]"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#F7F2EC] border-t border-[#E8DED5]">
          <div className="flex flex-col px-6 py-5 space-y-4">

            {navLinks.map((item,index) => (
              <Link
                key={index}
                to={item.path}
                className="text-[#1F1F1F] hover:text-[#C8A97E] font-medium"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <a href="https://wa.me/919098574648"
            className="bg-[#C8A97E] hover:bg-[#B89166] text-white px-7 py-3 rounded-full transition duration-300 shadow-md">
           
              Book Now
            
         </a>
         
          </div>
        </div>
      )}
    </header>
    

  );
}