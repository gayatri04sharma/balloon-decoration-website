
import ServiceCard from "../ServiceCard"
import image4 from "../../assets/images/corporate.jpg"
import image1 from "../../assets/images/birthday.jpg"
import image2 from "../../assets/images/aniversary image.png"
import image3 from "../../assets/images/baby shower image.png"

import image6 from "../../assets/images/festival image.PNG"
import image7 from "../../assets/images/wedding.png"
import {Link} from "react-router-dom"

const Category = () => {
  const services = [
    {
      image: image1,
      title: "Birthday Balloon Decoration",
      desc: "Premium balloon setups for birthday celebrations at home or venue.",
    },
    {
      image: image2,
      title: "Anniversary Decoration",
      desc: "Romantic and elegant decoration setups for anniversary events.",
    },
    {
      image: image3,
      title: "Baby Shower Decoration",
      desc: "Soft theme-based decoration for baby shower ceremonies.",
    },
{
      image: image4,
      title: "Corporate Event Decoration",
      desc: "Professional balloon decor for office events and launches.",
    },
  
     {
         image: image6,
        title: "Festival Decoration",
        desc: "vibrant balloon setups for festivals and cultural celebrations.",
    },
    {
        image: image7,
        title: "Wedding Decoration",
        desc: "Elegant balloon decor for wedding ceremonies and receptions.",
    },
   
  ];

  return (
    <div className="bg-[#FDF8F4] min-h-screen">

      {/* Hero Section */}
      <div className="text-center py-10 px-2">
        <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-gray-900">
          Our Services
        </h1>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          We design premium balloon decoration setups for every special occasion.
        </p>
      </div>

      {/* Services Grid */}
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-3 gap-6 pb-16">
        {services.map((item, index) => (
          <ServiceCard key={index} data={item}/>
        ))}
        
      </div>
          
          <div className="flex justify-center pb-5">
        <Link
          to="/services"
          className="bg-[#C8A97E] text-white px-10 py-3 rounded-full hover:bg-[#b89263] transition shadow-md"
        >
          View More
        </Link>
      </div>

     

    </div>
  );
};

export default Category;
