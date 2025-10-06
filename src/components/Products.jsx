
import { p1, p2, p3, p4, p5, p6, p7, p8 } from '../assets/img'
import { FaStar } from "react-icons/fa";
import { FaCartPlus } from "react-icons/fa6";
const Products = () => {
    const products = [
    {id:1, name:"Carton Astrount T-Shirts", brand:"adidas", price:90, image: p1, rating:5},
    {id:2, name:"Carton Astrount T-Shirts", brand:"adidas", price:90, image:p2, rating:5},
    {id:3, name:"Carton Astrount T-Shirts", brand:"adidas", price:90, image:p3, rating:5},
    {id:4, name:"Carton Astrount T-Shirts", brand:"adidas", price:90, image:p4, rating:5},
    {id:5, name:"Carton Astrount T-Shirts", brand:"adidas", price:90, image:p5, rating:5},
    {id:6, name:"Carton Astrount T-Shirts", brand:"adidas", price:90, image:p6, rating:5},
    {id:7, name:"Carton Astrount T-Shirts", brand:"adidas", price:90, image:p7, rating:5},
    {id:8, name:"Carton Astrount T-Shirts", brand:"adidas", price:90, image:p8, rating:5},
    ]
  return (

    <section id="Product1" className="section-p1">
    <h2>Featured Products</h2>
    <p>Summer Collection New Modern Design</p>

<div className="pro_container"> 
    
    {products.map((item)=> (
       
        <div key={item.id} className="pro">  
        <img  src={item.image} alt=""/>
        <div className="descreption">

<span>{item.brand}</span>
<h5>{item.name}</h5>

<div className="star">
<a href="#" className="hvr-icon-pop">
<i className="fa fa-star hvr-icon">  <FaStar /></i>
</a>      
<a href="#" className="hvr-icon-pop">
<i className="fa fa-star hvr-icon"><FaStar /></i>
</a>    
<a href="#" className="hvr-icon-pop">
<i className="fa fa-star hvr-icon"><FaStar /></i>
</a>      
<a href="#" className="hvr-icon-pop">
<i className="fa fa-star hvr-icon"><FaStar /></i>
</a>      
<a href="#" className="hvr-icon-pop">
<i className="fa fa-star hvr-icon"><FaStar /></i>
</a>

</div>
<h4>{item.price}</h4>

            </div>
            <i className="fa-solid fa-cart-plus cart hvr-icon"><FaCartPlus/></i>
            
            </div>
    ))
    }

    </div>
    </section>
  )
}

export default Products