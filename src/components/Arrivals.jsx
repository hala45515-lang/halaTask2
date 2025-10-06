
import { n1, n2, n3, n4, n5, n6, n7, n8 } from '../assets/img'
import { FaCartPlus } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { Link } from 'react-router';
const Arrivals = () => {
const Arri=[
    {id:1, img :n1, brand: "adidas", name: "Carton Astrount T-Shirts", price: "$90", rating:5},
    {id:2, img :n2, brand: "adidas", name: "Carton Astrount T-Shirts", price: "$90", rating:5},
    {id:3, img :n3, brand: "adidas", name: "Carton Astrount T-Shirts", price: "$90", rating:5},
    {id:4, img :n4, brand: "adidas", name: "Carton Astrount T-Shirts", price: "$90", rating:5},
    {id:5, img :n5, brand: "adidas", name: "Carton Astrount T-Shirts", price: "$90", rating:5},
    {id:6, img :n6, brand: "adidas", name: "Carton Astrount T-Shirts", price: "$90", rating:5},
    {id:7, img :n7, brand: "adidas", name: "Carton Astrount T-Shirts", price: "$90", rating:5},
    {id:8, img :n8, brand: "adidas", name: "Carton Astrount T-Shirts", price: "$90", rating:5},
    
]



  return (
<section id="Product1" className="section-p1">
        <h2>New Arrivals</h2>
        <p>Summer Collection New Modern Design</p>

        <div className="pro_container">
        {Arri.map((item)=>( 
         
      <div key={item.id} className="pro">
    
    <img src={item.img} alt=""/>
     <div className="descreption">
    <span>{item.brand}</span>
    <h5>{item.name}</h5>
    <div className="star">
        <i className="fa fa-star "  ><FaStar /> </i>
        <i className="fa fa-star"><FaStar /> </i>
        <i className="fa fa-star"><FaStar /> </i>
        <i className="fa fa-star"><FaStar /> </i>
        <i className="fa fa-star"><FaStar /> </i>
    </div>
    <h4>{item.price}</h4>
</div>
<a href="#"><i className="fa-solid fa-cart-plus cart   "><FaCartPlus/></i></a>
    
</div>

         ))}
            
        </div>
    </section>
  )
}

export default Arrivals