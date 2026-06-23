import React from "react";
import {
  MessageCircle,
  Phone,
  MapPin,
  Mail,
} from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa";

import { Link } from "react-router-dom";


const Footer = () => {
  return (
    <footer className="bg-[#2A2A2A] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Section */}
          <div>
            <h2 className="font-playfair text-3xl font-bold text-[#C8A97E]">
              Indore Event & Decoration
            </h2>

            <p className="mt-4 text-gray-300 leading-relaxed">
              Creating unforgettable celebrations with elegant balloon
              decorations and premium event styling.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-6">

              <a
                href="https://wa.me/+919098574648"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-[#C8A97E]/20 flex items-center justify-center hover:bg-[#C8A97E] transition duration-300"
              >
                <MessageCircle size={22} />
              </a>

              <a
                href="https://www.instagram.com/happywaladecoration?igsh=MTcyc3l5YmRsYXo4eQ%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-[#C8A97E]/20 flex items-center justify-center hover:bg-[#C8A97E] transition duration-300"
              >
                <FaInstagram size={22} />
              </a>
              
              <a
                href="https://www.facebook.com/profile.php?id=100088474201886"
                 target="_blank"
                 rel="noopener noreferrer"
                 className="w-11 h-11 rounded-full bg-[#C8A97E]/20 flex items-center justify-center hover:bg-[#C8A97E] transition duration-300">
                 <FaFacebook size={22} />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-[#C8A97E] mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-300">

              <li>
                <Link
                  to="/"
                  className="hover:text-[#C8A97E] transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="hover:text-[#C8A97E] transition"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="hover:text-[#C8A97E] transition"
                >
                  Services
                </Link>
              </li>

              <li>
                <Link
                  to="/gallery"
                  className="hover:text-[#C8A97E] transition"
                >
                  Gallery
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#C8A97E] transition"
                >
                  Contact Us
                </Link>
              </li>

            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold text-[#C8A97E] mb-5">
              Contact Info
            </h3>

            <div className="space-y-7 text-gray-300">

              <div className="flex items-start gap-6">
                <Phone
                  className="text-[#C8A97E] mt-1"
                  size={20}
                />

                <div>
                  <p> +919098574648</p>
                </div>
              </div>

              <div className=" flex items-start gap-6">
                <Mail
                  className="text-[#C8A97E] mt-1"
                  size={20}
                />

                <div>
                  <p>happywaladecoration
                    08@gmail.com</p>
                </div>
              </div>

            </div>
          </div>

          {/* Address */}
          <div>
            <h3 className="text-xl font-semibold text-[#C8A97E] mb-5">
              Address
            </h3>

            <div className="flex items-start gap-3 text-gray-300">

              <MapPin
                className="text-[#C8A97E] mt-1"
                size={20}
              />

              <p>
               61, behind Velocity Cinema, Ram Krishna Bagh,
                <br />
                 Indore, Madhya Pradesh 452001
                <br />
                India
              </p>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-gray-400 text-sm text-center md:text-left">
            ©  {new Date().getFullYear()} 
             <span> All Rights Reserved</span>  
          </p>

          <p className="text-gray-400 text-sm">
            Designed with ❤️ by Esquare Hub
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;