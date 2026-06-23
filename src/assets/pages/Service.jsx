
import ServiceCard from "../../components/ServiceCard";
import image4 from "../images/corporate.jpg"
import image1 from "../images/birthday.jpg"
import image2 from "../images/aniversary image.png"
import image3 from "../images/baby shower image.png"
import image5 from "../images/Theme.jpeg"
import image6 from "../images/festival image.PNG"
import image7 from "../images/wedding.png"

const Services = () => {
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
       image: image5,
        title: "Themed Party Decoration",
        desc: "Custom balloon setups for themed parties and celebrations.",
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
      <div className="text-center py-16 px-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-gray-900">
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
          
      {/* CTA Section */}
     <div className="bg-[#C8A97E] py-10 sm:py-12 md:py-16 px-4">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-black leading-tight">
      Want a Custom Decoration Setup?
    </h2>

    <a
      href="https://wa.me/919098574648"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block mt-6 sm:mt-8 bg-white text-black text-base sm:text-lg md:text-xl font-medium px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-md hover:bg-gray-100 transition duration-300"
    >
      Book on WhatsApp
    </a>
  </div>
</div>

    </div>
  );
};

export default Services;