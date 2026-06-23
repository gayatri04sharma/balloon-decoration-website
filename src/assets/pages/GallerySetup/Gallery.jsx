
import React from "react";
import {Link} from "react-router-dom";
import birthday from "../../images/birthday.jpg"
import babyShower from "../../images/baby shower image.png";
import anniversary from "../../images/aniversary image.png";
import wedding from "../../images/wedding.png";
import corporate from "../../images/corporate.jpg";
import festival from "../../images/festival image.PNG";
import theme from "../../images/theme.jpeg";
import outdoor from "../../images/outdoor.png"
import kids from "../../images/kids.png";
import Proposal from "../../images/proposal.png";
import custom from "../../images/custom.jpeg";
import luxury from "../../images/luxury.jpeg";
import betterTogether from "../../images/better-together.jpg";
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
  {
    id:4,
    image: wedding,
    title: "Wedding Decorations",
    category: "Wedding",
    path:"/gallery/wedding",
  },
  {
    id:5,
    image: corporate,
    title: "Corporate Events",
    category: "Corporate",
    path:"/gallery/corporate",
  },
  {
    id:6,
    image: festival,
    title: "Festival Decorations",
    category: "Festival",
    path:"/gallery/festival",
  },
  {
    id:7,
    image: theme,
    title: "Themed Parties",
    category: "Themed",
    path:"/gallery/themed",
  },
  {
    id:8,
    image: outdoor,
    title: "Outdoor Events",
    category: "Outdoor",
    path:"/gallery/outdoor",
  },
  {
    id:9,
    image: kids,
    title: "Kids Parties",
    category: "Kids",
    path:"/gallery/kids",
  },
  {
    id:10,
    image: Proposal,
    title: "Proposal Setup",
    category: "Proposal Setup",
    path:"/gallery/proposal",
  },
  {
    id:11,
    image: custom,
    title: "Custom Setups",
    category: "Custom",
    path:"/gallery/custom",
  },
  
  {
    id:12,
    image: luxury,
    title: "Luxury Events",
    category: "Luxury",
    path:"/gallery/luxury",
  },
  {
    id:13,
    image: betterTogether,
    title: "Better Together",
    category: "Collaboration",
    path:"/gallery/betterTogether",
  },
  
];

const Gallery = () => {
  return (
    <section className="bg-[#FDF8F4] py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="uppercase tracking-[4px] text-[#C8A97E] text-sm font-medium">
            Our Portfolio
          </span>

          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1F1F1F] mt-4">
            Celebrations We've Created
          </h2>

          <p className="font-poppins text-[#5B5B5B] max-w-2xl mx-auto mt-5">
            Explore some of our favorite balloon decoration setups,
            designed to make every celebration unforgettable.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {categories.map((item, index) => (
            <Link  key={item.id} to={item.path} >
            <div
              key={index}
              className="group relative overflow-hidden rounded-[30px] shadow-[0_10px_25px_rgba(0,0,0,0.12)]
  transition-transform duration-700 group-hover:scale-110"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[400px]  object-cover transition-transform duration-700 group-hover:scale-110"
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

                <h3 className="font-playfair text-2xl text-white font-semibold">
                  {item.title}
                </h3>
              </div>
            </div>
             </Link>
          ))}
        </div>
       

        {/* Button */}
        {/* <div className="flex justify-center mt-14">
          <button className="bg-[#C8A97E] hover:bg-[#B89166] text-white px-10 py-4 rounded-full font-medium transition-all duration-300 shadow-lg">
            View More
          </button>
        </div> */}
      </div>
    </section>
  );
};

export default Gallery;