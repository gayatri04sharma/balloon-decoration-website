import Home from "./assets/pages/Home"
import Hero from "./components/Hero"

import About from "./assets/pages/About"
import Contact from "./assets/pages/Contact"
import Services from "./assets/pages/Service"
import Gallery from "./assets/pages/GallerySetup/Gallery"
import {  Routes, Route, BrowserRouter } from  "react-router-dom"
import Footer from "./assets/pages/Footer"
import Birthday from "./assets/pages/GallerySetup/birthday"
import Anniversary from "./assets/pages/GallerySetup/Anniversary"
import BabyShower from "./assets/pages/GallerySetup/BabyShower"
import Wedding from "./assets/pages/GallerySetup/Wedding"
import Corporate from "./assets/pages/GallerySetup/Corporate"
import ScrollToTop from "./components/ScrollToTop"
import Festival from "./assets/pages/GallerySetup/festival"
import Theme from "./assets/pages/GallerySetup/Theme"
import Outdoor from "./assets/pages/GallerySetup/Outdoor"
import Kids from "./assets/pages/GallerySetup/kids"
import Proposal from "./assets/pages/GallerySetup/Proposal"
import Custom from "./assets/pages/GallerySetup/custom"
import Luxury from "./assets/pages/GallerySetup/luxury"
import BetterTogether from "./assets/pages/GallerySetup/betterTogether"






// import { Contact } from "lucide-react"

function App(){
  return(
    <>
  <BrowserRouter>
 
    <ScrollToTop/>
     <Home />
    
  
       <Routes>
        <Route path="/" element={<Hero />}/>
        
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services/>}/>
        <Route path="/gallery" element={<Gallery/>}/>
        
   
        <Route path="/gallery/birthday" element={<Birthday/>}/>
        <Route path="/gallery/anniversary" element={<Anniversary/>}/>
        <Route path="/gallery/babyshower" element={<BabyShower/>}/>
        <Route path="/gallery/wedding" element={<Wedding/>}/>
        <Route path="/gallery/corporate" element={<Corporate/>}/>
        <Route path="/gallery/festival" element={<Festival/>}/>
        <Route path="/gallery/themed" element={<Theme/>}/>
        <Route path="/gallery/outdoor" element={<Outdoor/>}/>
        <Route path="/gallery/kids" element={<Kids/>}/>
        <Route path="/gallery/proposal" element={<Proposal/>}/>
        <Route path="/gallery/custom" element={<Custom/>}/>
        <Route path="/gallery/luxury" element={<Luxury/>}/>
        <Route path="/gallery/betterTogether" element={<BetterTogether/>}/>
        
     

        <Route path="/contact" element={<Contact/>}/>
       </Routes>
        
       <Footer />
       
      </BrowserRouter>
   </> 
  )
}


export default App;