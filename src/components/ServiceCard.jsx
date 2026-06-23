import { FaBirthdayCake } from "react-icons/fa";

const ServiceCard = ({ data }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">

      <img  src= {data.image} alt={data.title} className="w-full h-48 object-cover" />
       

      <h3 className="text-xl font-semibold mb-2 mt-5">
        {data.title}
      </h3>

      <p className="text-gray-600 text-sm">
        {data.desc}
      </p>

      <a
        href="https://wa.me/+919098574648"
        target="_blank"
        className="mt-4 inline-block text-sm text-green-600 font-medium"
      >
        Enquire Now →
      </a>

    </div>
  );
};

export default ServiceCard;