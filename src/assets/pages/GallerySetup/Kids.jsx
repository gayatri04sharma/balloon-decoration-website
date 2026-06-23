import img1 from "../../images/kids.png";
import img2 from "../../images/kids1.jpeg"
import img3 from "../../images/kids2.jpeg"
import img4 from "../../images/kids3.jpeg"
import img5 from "../../images/kids4.jpeg"
import img6 from "../../images/kids5.jpeg"
import img7 from "../../images/kids6.jpeg"
import img8 from "../../images/kids7.jpeg"
import img9 from "../../images/kids8.jpeg"
import img10 from "../../images/kids9.jpeg"
import img11 from "../../images/kids10.jpeg"
function Kids(){
    return(
        <>
        <div className="max-w-7xl mx-auto py-16 px-6">
                       <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-10">
                       Kids Parties
                       </h1>
                 
                       <div className="grid md:grid-cols-3 gap-6">
                          <img src={img1} alt=""  className="w-full h-100 object-cover"/>
                          <img src={img2} alt=""  className="w-full h-100 object-cover"/>
                          <img src={img3} alt=""  className="w-full h-100 object-cover"/>
                          <img src={img4} alt="" className="w-full h-100 object-cover" />
                          <img src={img5} alt=""  className="w-full h-100 object-cover"/>
                          <img src={img6} alt=""  className="w-full h-100 object-cover"/>
                          <img src={img7} alt=""  className="w-full h-100 object-cover"/>
                          <img src={img8} alt=""  className="w-full h-100 object-cover"/>
                          <img src={img9} alt="" className="w-full h-100 object-cover" />
                          <img src={img10} alt=""  className="w-full h-100 object-cover"/>
                          
                          
                       </div>

                     </div>
        
        </>
    )
}

export default Kids;