import img1 from "../../images/better-together.jpg";
function BetterTogether(){
    return(
        <>
        <div className="max-w-7xl mx-auto py-16 px-6">
                       <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-10">
                       Better Together
                       </h1>
                 
                       <div className="grid md:grid-cols-3 gap-6">
                         <img src={img1} alt="" />
                         
                         
                       </div>
                     </div>
        </>
    )
}

export default BetterTogether;