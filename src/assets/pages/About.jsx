import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { ArrowLeft, ArrowRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import React from "react";
import image from "../images/about.png"
import ourStory from "../images/our story.png"
import {
  Palette,
  Award,
  Heart,
  Clock,  
  Calendar,
  Sparkles,
  PartyPopper,
  Camera,
} from "lucide-react";

const features = [
  {
    icon: Palette,
    title: "Custom Designs",
    desc: "Unique balloon setups tailored to your celebration theme.",
  },
  {
    icon: Award,
    title: "Premium Quality",
    desc: "High-quality balloons with elegant finishing touches.",
  },
  {
    icon: Heart,
    title: "Passion & Creativity",
    desc: "Every celebration is crafted with love and attention.",
  },
  {
    icon: Clock,
    title: "On-Time Service",
    desc: "Stress-free setup with reliable execution.",
  },
];

const process = [
  {
    icon: Calendar,
    title: "Consultation",
    desc: "We understand your vision and celebration goals.",
  },
  {
    icon: Palette,
    title: "Design Planning",
    desc: "Custom themes and decoration concepts are created.",
  },
  {
    icon: Sparkles,
    title: "Setup & Styling",
    desc: "Our team transforms the venue beautifully.",
  },
  {
    icon: PartyPopper,
    title: "Celebrate",
    desc: "Enjoy unforgettable moments with your loved ones.",
  },
];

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
    name: "sohan dharwe",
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

export default function About() {
  return (
    <div className="bg-[#FDF8F4] overflow-hidden">
      {/* HERO SECTION */}
      <section className="pt-20 pb-16 lg:pt-24 lg:pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <p className="uppercase tracking-[3px] text-[#C8A97E] text-sm mb-3">
                About Indore Event & decoration
              </p>

              <h1 className="font-serif text-5xl lg:text-6xl font-bold text-[#1F1F1F] leading-tight">
                Turning Celebrations Into
                <span className="block text-[#C8A97E] mt-2">
                  Beautiful Memories
                </span>
              </h1>

              <p className="mt-4 text-[#5B5B5B] text-base md:text-lg leading-relaxed">
                We specialize in creating elegant balloon decorations
                that transform ordinary moments into unforgettable
                celebrations filled with joy and style.
              </p>
              
             
              
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-[#C8A97E]/20 blur-3xl rounded-full"></div>

              <img
                src={image}
                alt="Balloon Decoration"
                className="relative rounded-[40px] shadow-xl object-cover"
              />

              <div className="absolute top-8 right-8 bg-white px-6 py-4 rounded-3xl shadow-lg">
                <p className="text-[#C8A97E] font-semibold text-lg">
                  500+
                </p>
                <p className="text-sm text-gray-500">
                  Events Decorated
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <img
              src={ourStory}
              alt="Our Story"
              className="rounded-[30px] shadow-lg object-cover"
            />

            <div>
              <p className="uppercase tracking-[4px] text-[#C8A97E] text-sm mb-3">
                Our Story
              </p>

              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1F1F1F]">
                Creating Joy Through Every Celebration
              </h2>

              <p className="mt-6 text-[#5B5B5B] leading-relaxed">
                What started as a passion for creating magical celebrations
                has grown into a trusted balloon decoration service. From
                birthdays and baby showers to weddings and corporate events,
                we believe every occasion deserves to be beautifully celebrated.
              </p>

              <div className="grid grid-cols-3 gap-6 mt-10">
                <div>
                  <h3 className="text-3xl font-bold text-[#C8A97E]">
                    500+
                  </h3>
                  <p className="text-sm text-gray-500">
                    Events
                  </p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-[#C8A97E]">
                    100+
                  </h3>
                  <p className="text-sm text-gray-500">
                    Happy Clients
                  </p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-[#C8A97E]">
                    5+
                  </h3>
                  <p className="text-sm text-gray-500">
                    Years
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="uppercase tracking-[4px] text-[#C8A97E] text-sm">
              Why Choose Us
            </p>

            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1F1F1F] mt-3">
              Why Families Love Indore Event & Decoration
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="bg-white rounded-[30px] p-8 shadow-sm hover:shadow-lg transition"
                >
                  <div className="w-16 h-16 rounded-2xl bg-[#C8A97E]/10 flex items-center justify-center">
                    <Icon className="text-[#C8A97E]" size={30} />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-[#1F1F1F]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[#5B5B5B]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1F1F1F]">
              How We Bring Your Vision To Life
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => {
              const Icon = step.icon;

              return (
                <div key={index} className="text-center">
                  <div className="mx-auto w-20 h-20 rounded-full bg-[#C8A97E]/10 flex items-center justify-center">
                    <Icon className="text-[#C8A97E]" size={32} />
                  </div>

                  <h3 className="mt-5 text-xl font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-[#5B5B5B]">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 ">
          <div className="text-center mb-14">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1F1F1F]">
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
    <div className="flex justify-center items-center gap-12 mt-2 ">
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

      {/* CTA */}
      <section className="py-20 bg-[#1F1F1F]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <Camera
            className="mx-auto text-[#C8A97E]"
            size={50}
          />

          <h2 className="mt-6 font-serif text-2xl sm:text-3xl md:text-4xl text-white font-bold">
            Let's Create Something Beautiful Together
          </h2>

          <p className="mt-5 text-gray-300 text-lg">
            From birthdays to weddings, we bring your dream
            celebrations to life with elegance and creativity.
          </p>
          <a href="https://wa.me/+919098574648"
             target="_blank">
          <button className="mt-8 bg-[#C8A97E] hover:bg-[#B89166] transition text-white px-8 py-4 rounded-full">
            Book Your Event
          </button>
          </a>
        </div>
      </section>
    </div>
  );
}