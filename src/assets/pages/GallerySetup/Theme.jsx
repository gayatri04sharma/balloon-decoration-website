import img1 from "../../images/theme.jpeg"
import img2 from "../../images/theme1.jpeg"
import img3 from "../../images/theme2.jpeg"
import img4 from "../../images/theme3.jpeg"
function Theme(){
    return(
        <>
        <div className="max-w-7xl mx-auto py-16 px-6">
                       <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-10">
                        Theme parties
                       </h1>
                 
                       <div className="grid md:grid-cols-3 gap-6">
                         <img src={img1} alt="" className="w-full h-100 object-cover" />
                         <img src={img2} alt="" className="w-full h-100 object-cover" />
                         <img src={img3} alt="" className="w-full h-100 object-cover" />
                         <img src={img4} alt="" className="w-full h-100 object-cover" />
                         
                       </div>
                     </div>
        
        </>
    )
}
 export default Theme;