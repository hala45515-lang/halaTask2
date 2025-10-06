import { Link } from "react-router"
import { v } from "../../assets/img"


const AboutApp = () => {
  return (
    <section id="about_app"  className="section-p1 ">
    <h1>Download Our <Link href="#">App</Link> </h1>
    

   <div class="video" >
       <video autoPlay muted loop src={v}></video>
   </div>

   </section>
  )
}

export default AboutApp