import React from "react";


import { FaInstagram, FaFacebook, FaWhatsapp, FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock} from "react-icons/fa";

const Contact = () => {
  return (
    <div className="bg-[#FAF7F2] min-h-screen">

      {/* Hero Section */}
      <section className="bg-[#1F1F1F] text-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif md:text-5xl font-bold mb-4">
            Contact Us
          </h1>

          <p className="text-gray-300 text-lg">
            Let's make your celebrations unforgettable with beautiful balloon decorations.
          </p>
        </div>
      </section>

      {/* Contact Information */}
     <section className="max-w-7xl mx-auto px-6 py-20">
  <div className="grid lg:grid-cols-3 gap-10">

    {/* Left Side - Contact Cards */}
    <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">

      {/* Email */}
      <div className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition duration-300 border border-[#F3E5D8]">
        <div className="w-14 h-14 bg-[#C8A97E]/20 rounded-full flex items-center justify-center mb-5">
          <FaEnvelope className="text-[#C8A97E]" size={28} />
        </div>

        <h3 className="text-xl font-semibold text-[#1F1F1F] mb-2">
          Email Us
        </h3>

        <p className="text-gray-600 break-words">
          happywaladecoration08@gmail.com
        </p>
      </div>

      {/* Phone */}
      <div className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition duration-300 border border-[#F3E5D8]">
        <div className="w-14 h-14 bg-[#C8A97E]/20 rounded-full flex items-center justify-center mb-5">
          <FaPhone className="text-[#C8A97E]" size={28} />
        </div>

        <h3 className="text-xl font-semibold text-[#1F1F1F] mb-2">
          Call Us
        </h3>

        <p className="text-gray-600">
          +91 90985 74648
        </p>
      </div>

      {/* Address */}
      <div className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition duration-300 border border-[#F3E5D8]">
        <div className="w-14 h-14 bg-[#C8A97E]/20 rounded-full flex items-center justify-center mb-5">
          <FaMapMarkerAlt className="text-[#C8A97E]" size={28} />
        </div>

        <h3 className="text-xl font-semibold text-[#1F1F1F] mb-2">
          Visit Us
        </h3>

        <p className="text-gray-600 leading-relaxed">
          Indore Event & Decoration
          <br />
          61, Behind Velocity Cinema,
          <br />
          Ram Krishna Bagh,
          <br />
          Indore, MP 452001
        </p>
      </div>

      {/* Working Hours */}
      <div className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition duration-300 border border-[#F3E5D8]">
        <div className="w-14 h-14 bg-[#C8A97E]/20 rounded-full flex items-center justify-center mb-5">
          <FaClock className="text-[#C8A97E]" size={28} />
        </div>

        <h3 className="text-xl font-semibold text-[#1F1F1F] mb-2">
          Working Hours
        </h3>

        <p className="text-gray-600">
          Mon – Sun
          <br />
          9:00 AM – 9:00 PM
        </p>
      </div>

    </div>

    {/* Right Side - Social Media Card */}
    <div className="bg-[#1F1F1F] text-white p-10 rounded-3xl shadow-lg flex flex-col justify-center">

      <span className="text-[#C8A97E] uppercase tracking-[3px] text-sm mb-3">
        Stay Connected
      </span>

      <h2 className="text-2xl sm:text-3xl md:text-4xl font-playfair font-bold mb-5">
        Follow Our Journey
      </h2>

      <p className="text-gray-300 mb-10 leading-relaxed">
        Explore our latest balloon decorations, event setups,
        and celebration inspirations on social media.
      </p>

      <div className="space-y-5">

        <a
          href="https://www.instagram.com/happywaladecoration/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-[#C8A97E] transition duration-300"
        >
          <FaInstagram size={24} />
          <span>@your_instagram</span>
        </a>

        <a
          href=" https://www.facebook.com/profile.php?id=100088474201886"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-[#C8A97E] transition duration-300"
        >
          <FaFacebook size={24} />
          <span>Facebook Page</span>
        </a>

        <a
          href="https://wa.me/919098574648"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 p-4 rounded-2xl bg-white/5  hover:bg-[#C8A97E] transition duration-300"
        >
          <FaWhatsapp size={24} />
          <span>Chat on WhatsApp</span>
        </a>

      </div>

    </div>

  </div>
</section>

      {/* Full Width Map */}
     <section className=" shadow-lg">
  <iframe
    title="HAPPY WALA DECORATION INDORE Location"
    src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d13319.89638443172!2d75.88825034999999!3d22.7378602!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x3962e3195362945f%3A0xac0bba12a27c5a58!2sHAPPY%20WALA%20DECORATION%20INDORE%2C%2061%2C%20behind%20Velocity%20Cinema%2C%20Ram%20Krishna%20Bagh%2C%20Indore%2C%20Madhya%20Pradesh%20452001!3m2!1d22.742870699999997!2d75.9035274!5e1!3m2!1sen!2sin!4v1780981503608!5m2!1sen!2sin"
    width="100%"
    height="450"
    
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    className="w-full h-[300px] md:h-[400px] lg:h-[450px ] "
  />
</section>

    </div>
  );
};

export default Contact;