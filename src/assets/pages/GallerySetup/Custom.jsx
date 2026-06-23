import img1 from "../../images/custom.jpeg"
import img2 from "../../images/custom1.jpeg"
import img3 from "../../images/custom2.jpeg"
function Custom(){
    return(
        <>
        <div className="max-w-7xl mx-auto py-16 px-6">
                       <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-10">
                        Custom Setups
                       </h1>
                 
                       <div className="grid md:grid-cols-3 gap-6">
                        <img src={img1} alt="" className="w-full h-100 object-cover" />
                        <img src={img2} alt="" className="w-full h-100 object-cover" />
                        <img src={img3} alt="" className="w-full h-100 object-cover" />
                         
                         
                       </div>
                     </div>
        
        </>
    )
}

export default Custom;