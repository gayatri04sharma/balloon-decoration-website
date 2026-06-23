import React from "react";
import {Camera} from "lucide-react"
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { ArrowLeft, ArrowRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

import image from "../assets/images/hero-image.png";
import Category from "../components/categories/Category";

import birthday from "../assets/images/birthday.jpg"
import babyShower from "../assets/images/baby shower image.png"
import anniversary from "../assets/images/aniversary image.png"
import {Link} from "react-router-dom"
import { FaInstagram, FaFacebook, FaWhatsapp, FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock} from "react-icons/fa";

const Hero = () => {
  const testimonials = [
  {
    name: "Ayush Singh",
    review:
    "Beautiful House Warming Decoration! Excellent service, creative setup and on-time work. Thank you Happy Wala Decoration.”"
  },
  {
    name: "Samiksha Vishwakarma",
    review:
     "The decorations were absolutely stunning! The theme was perfectly captured, and the attention to detail was impressive. The setup looked elegant, aesthetic, and exactly how we wanted for our home function. "
  },
  {
    name: "Sanjay yadav",
    review:
      "It was my brother wedding i booked him at raw for haldi ceremony,mahendi decoration  and all shadi decoration  you did a very good decoration you do bhaiya thank you so much for your good work and bride groom entry bhi bhout aachi thi💗 ",
  },
    {
    name: "yash Gangra",
    review:
      "Decoration was done beautifully, sir. Everything looked perfect. Thank you for such wonderful work"
  },
  {
    name: "",
    review:
         "The decoration was absolutely stunning and exceeded my expectations. Every detail was thoughtfully arranged and beautifully executed, with colors and themes perfectly matched to the occasion. Everything looked picture-perfect, and guests couldn’t stop complimenting the décor. The quality, creativity, and elegance truly stood out. Overall, it was one of the best decoration experiences I’ve had and I highly recommend their work...😊😊"
  },
    {
    name: "Monika rai",
    review:
        "Absolutely loved the decoration work! Everything was beautifully arranged with great attention to detail.The setup looked elegant, aesthetic, and exactly how we wanted for our home function"
  },
  {
    name: "Ramanath Mallick",
    review:
        " Very cooperative and professional....they know what you want ...Great Job by Happy Wala team. Thanks for making birthday to next level by adding your Ideas."
  },
  {
    name: "Akshay Kumar",
    review:
       "Arvind has been working with our family for a long time. He usually handles the decorations for all our birthday functions which we host at Apna Avenue. He is one of the sweetest and most hardworking people I’ve met. If you’re looking for quick decorations with an aesthetic touch at a very reasonable price in Indore, he is definitely the right person to contact."
  },


];
const categories = [
  {
    id: 1,
    image: birthday,
    title: "Birthday Celebrations",
    category: "Birthday",
    path :"/gallery/birthday",
  },
  {
    id:2,
    image: babyShower,
    title: "Baby Shower Decor",
    category: "Baby Shower",
    path :"/gallery/babyshower",
  },
  {
    id:3,
    image: anniversary,
    title: "Anniversary Setup",
    category: "Anniversary",
    path: "/gallery/anniversary",
  },
]

  return (
    <div className="bg-[#FDF8F4] text-[#1F1F1F]">
    <section className="relative bg-[#FDF8F4] min-h-[90vh] flex items-center overflow-hidden">

      {/* 🌸 Floating Rose-Gold Background Blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[400px] h-[400px] bg-[#F3E5D8] rounded-full blur-3xl opacity-40 top-10 left-10"></div>
        <div className="absolute w-[300px] h-[300px] bg-[#C8A97E]/20 rounded-full blur-3xl bottom-10 right-10"></div>
      </div>

      {/* Floating particles (light premium effect) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <span
            key={i}
            className="absolute w-2 h-2 bg-[#C8A97E]/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${4 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-0 relative z-10">

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* CONTENT */}
          <div className="space-y-4 lg:space-y-5">

            {/* Header line */}
            <div className="flex items-center gap-2">
              <span className="w-12 h-[1px] bg-[#C8A97E]"></span>
              <p className="uppercase tracking-[4px] text-[#C8A97E] text-sm font-medium">
                Create • Celebrate • Cherish
              </p>
            </div>

            {/* Title */}
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl  font-bold text-[#1F1F1F] leading-tight word-spacing-2">
                We Make Birthdays
              </h2>

              <h3
                className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-0 flex-start"
                style={{
                  color: "#D4A373",
                
                }}
              >
                Unforgettable
              </h3>
            </div>

            {/* Description */}
            <p className="text-[#5B5B5B] text-lg leading-relaxed max-w-lg">
              From intimate birthday gatherings to grand celebrations,
              we transform your vision into magical moments with elegant
              balloon decorations and premium event styling.
            </p>

            {/* 🎯 TRUST BAR (BIG PREMIUM VERSION) */}
            <div className="grid grid-cols-3 gap-3 max-w-lg">

              <div className="bg-white/70 backdrop-blur-md border border-[#E8DED5] rounded-2xl p-3 text-center shadow-md">
                {/* <div className="text-yellow-500">★★★★★</div> */}
                <p className="text-2xl font-bold text-[#1F1F1F]">4.9</p>
                <p className="text-xs text-[#5B5B5B]">Rating</p>
              </div>

              <div className="bg-white/70 backdrop-blur-md border border-[#E8DED5] rounded-2xl p-3 text-center shadow-md">
                {/* <p className="text-2xl">🎈</p> */}
                <p className="text-2xl font-bold text-[#1F1F1F]">200+</p>
                <p className="text-xs text-[#5B5B5B]">Events</p>
              </div>

              <div className="bg-white/70 backdrop-blur-md border border-[#E8DED5] rounded-2xl p-3 text-center shadow-md">
                {/* <p className="text-2xl">⚡</p> */}
                <p className="text-2xl font-bold text-[#1F1F1F]">24/7</p>
                <p className="text-xs text-[#5B5B5B]">Support</p>
              </div>

            </div>
            

            {/* CTA */}
            <div className="flex flex-wrap gap-4 pt-1">

              <a
                href="https://wa.me/919098574648?text=Hi%20I%20want%20balloon%20decoration%20for%20my%20event"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#C8A97E] hover:bg-[#B89166] text-white px-8 py-4 rounded-full font-medium shadow-lg transition"
              >
                  Book Now
                
              </a>
            </div>
          </div>

          {/* IMAGE SECTION */}
          <div className="relative">

            <div className="absolute inset-0 bg-[#F3E5D8] rounded-full blur-3xl opacity-40"></div>

            <img
              src={image}
              alt="Birthday Decoration"
              className=" relative w-full max-w-[620px] lg:max-w-[680px] mx-auto rounded-[40px] shadow-[0_25px_70px_rgba(200,169,126,0.25)] z-10"
            />

            {/* Floating mini decoration images (concept layer) */}
            <div className="absolute top-10 left-0 w-20 h-20 rounded-xl bg-white shadow-lg rotate-[-10deg] opacity-90"></div>
            <div className="absolute bottom-10 right-0 w-24 h-24 rounded-xl bg-white shadow-lg rotate-[8deg] opacity-90"></div>

            {/* Neon text */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 z-20">
              <h2 className="text-2xl sm:text-3xl md:text-4xl text-center text-[#F6D7A7] drop-shadow-lg">
                Let's <br /> Celebrate
              </h2>
            </div>

          </div>

        </div>
      </div>
      

    </section>
     
         <Category/>

          <section className="py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl  font-bold text-[#1F1F1F]">
              What Our Clients Say
            </h2>
          </div>
               <Swiper
      modules={[Navigation, Autoplay]}
      navigation={{
        prevEl: ".testimonial-prev",
        nextEl: ".testimonial-next",
      }}
      autoplay={{
        delay: 11000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      loop={true}
    >

          
            {testimonials.map((item, index) => (
              <SwiperSlide key={index}>
              <div
               
                className="bg-white rounded-[30px] p-8 shadow-sm"
              >
                <div className="text-[#C8A97E] text-xl mb-4">
                  ★★★★★
                </div>

                <p className="text-[#5B5B5B] italic">
                  "{item.review}"
                </p>

                <h4 className="mt-6 font-semibold text-[#1F1F1F]">
                  {item.name}
                </h4>
              </div>
              </SwiperSlide>
            ))}
            </Swiper>
          </div>
          {/* Navigation Arrows */}
    <div className="flex justify-center items-center gap-12 mt-4">
      <button
        className="testimonial-prev text-[#1F1F1F] hover:text-[#C8A97E] transition"
      >
        <ArrowLeft size={34} strokeWidth={1.5} />
      </button>

      <button
        className="testimonial-next text-[#1F1F1F] hover:text-[#C8A97E] transition"
      >
        <ArrowRight size={34} strokeWidth={1.5} />
      </button>
    </div>
      
      </section>

       <div className="text-center mb-14 pt-10">
          

          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1F1F1F] mt-4">
            Celebrations We've Created
          </h2>

          <p className="font-poppins text-[#5B5B5B] max-w-2xl mx-auto mt-5">
            Explore some of our favorite balloon decoration setups,
            designed to make every celebration unforgettable.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-4 md:px-20">

          {categories.map((item, index) => (
            <Link  key={item.id} to={item.path} >
            <div
              key={index}
              className="group relative overflow-hidden rounded-[30px] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.18)]"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent">
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 p-15 translate-y-6  group-hover:translate-y-0  transition-all duration-500">

                <span className="inline-block px-4 py-1 rounded-full bg-[#C8A97E] text-white text-sm font-medium mb-3">
                  {item.category}
                </span>

                <h3 className="font-playfair text-2xl md:text-3xl text-white font-semibold">
                  {item.title}
                </h3>
              </div>
            </div>
             </Link>
             
          ))}
           
         
        </div>
         <div className="flex justify-center items-center pt-10 pb-15">
        <Link
          to="/gallery"
          className="bg-[#C8A97E] text-white px-10 py-3 rounded-full hover:bg-[#b89263] transition shadow-md"
        >
          View More
        </Link>
      </div>


        {/* CTA */}
      <section className="py-20 bg-[#1F1F1F]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <Camera
            className="mx-auto text-[#C8A97E]"
            size={50}
          />

          <h2 className="mt-6 font-serif  text-2xl sm:text-3xl md:text-4xl text-white font-bold">
            Let's Create Something Beautiful Together
          </h2>

          <p className="mt-5 text-gray-300 text-lg">
            From birthdays to weddings, we bring your dream
            celebrations to life with elegance and creativity.
          </p>
          <a href="https://wa.me/+919098574648"
             target="_blank">
          <button className="mt-8 bg-[#C8A97E] hover:bg-[#B89263] transition text-white shadow-md px-8 py-4 rounded-full">
            Book Your Event
          </button>
          </a>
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
    
            <h3 className="text-xl md:text-2xl font-semibold text-[#1F1F1F] mb-2">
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
        

      
  </div>
  );
};

export default Hero;