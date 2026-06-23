import img1 from "../../images/baby shower image.png";
import img2 from "../../images/babyshower1.jpeg"
import img3 from "../../images/babyshower2.jpeg"
import img4 from "../../images/babyshower3.jpeg"
import img5 from "../../images/babyshower4.jpeg"
import img6 from "../../images/babyshower5.jpeg"
import img7 from "../../images/babyshower6.jpeg"
import img8 from "../../images/babyshower7.jpeg"
import img9 from "../../images/babyshower8.jpeg"
function BabyShower(){
    return(
        <>
        <div className="max-w-7xl mx-auto py-16 px-6">
                       <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-10">
                        Baby Shower 
                       </h1>
                 
                       <div className="grid md:grid-cols-3 gap-6">
                         <img src={img1} alt="" className="w-full h-100 object-cover" />
                         <img src={img2} alt="" className="w-full h-100 object-cover" />
                          <img src={img3} alt=""  className="w-full h-100 object-cover"/>
                          <img src={img4} alt=""  className="w-full h-100 object-cover"/>
                          <img src={img5} alt=""  className="w-full h-100 object-cover"/>
                          <img src={img6} alt=""  className="w-full h-100 object-cover"/>
                          <img src={img7} alt=""  className="w-full h-100 object-cover"/>
                          <img src={img8} alt=""  className="w-full h-100 object-cover"/>
                          <img src={img9} alt=""  className="w-full h-100 object-cover"/>
                       </div>
                     </div>
        </>
    )
}

export default BabyShower;