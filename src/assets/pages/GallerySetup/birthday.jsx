

import img1 from "../../images/birthday.jpg"
import img2 from "../../images/BDAY.jpg";
import img3 from "../../images/birthday2.jpeg"
import img4 from "../../images/birthday3.jpeg"
import img5 from "../../images/birthday4.jpeg"
import img6 from "../../images/birthday5.jpeg"
import img7 from "../../images/birthday6.jpeg"
import img8 from "../../images/birthday7.jpeg"
import img9 from "../../images/birthday8.jpeg"
import img10 from "../../images/birthday9.jpeg"
import img11 from "../../images/birthday10.jpeg"
import img12 from "../../images/birthday11.jpeg"
function Birthday(){
    return(
        <>
        <div className="max-w-7xl mx-auto py-16 px-6">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-10">
        Birthday Decorations
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
     
        <img src={img4} alt="" className="w-full h-100 object-cover" />
        <img src={img2} alt="" className="w-full h-100 object-cover" />
        <img src={img3} alt="" className="w-full h-100 object-cover"/>
        <img src={img1} alt="" className="w-full h-100 object-cover"/>
        <img src={img5} alt="" className="w-full h-100 object-cover"/>
        <img src={img6} alt="" className="w-full h-100 object-cover"/>
        <img src={img7} alt="" className="w-full h-100 object-cover"/>
        <img src={img8} alt="" className="w-full h-100 object-cover"/>
        <img src={img9} alt="" className="w-full h-100 object-cover"/>  
        <img src={img10} alt="" className="w-full h-100 object-cover"/>
        <img src={img11} alt="" className="w-full h-100 object-cover"/>

      </div>
    </div>
        </>
    )
}

export default Birthday;