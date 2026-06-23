import img1 from "../../images/festival image.PNG"
function Festival(){
    return(
        <>
        <div className="max-w-7xl mx-auto py-16 px-6">
                       <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-10">
                       Festival Decoration
                       </h1>
                 
                       <div className="grid md:grid-cols-3 gap-6">
                         <img src={img1} alt="" />
                         
                         
                       </div>
                     </div>
        
        </>
    )
}

export default Festival;