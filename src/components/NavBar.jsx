
import { Link, NavLink } from "react-router"
import { logo } from "../assets/img"
import { SlBasket } from "react-icons/sl"

//import { SlBasket } from 'react-icons/sl';
const NavBar = () => {
  return (
    <section id="header">
    <Link to='/'> <img src={logo} alt=""/> </Link>
    
    <div>
        <ul id="navBar">
         <li><NavLink className="hidLinkSmallScreen" to= '/'>Home</NavLink></li>
         <li><NavLink  className="hidLinkSmallScreen" to ='/Shop'>Shop</NavLink></li>
        <li><NavLink className="hidLinkSmallScreen" to ='/Blog'>Blog</NavLink></li>
         <li><NavLink className="hidLinkSmallScreen" to= '/About'>About</NavLink></li>
         <li><NavLink className="hidLinkSmallScreen" to='/Contact'>Contact</NavLink></li>
         <li><NavLink to='/Cart' ><i className="fa-sharp fa-solid fa-cart-shopping">  <SlBasket /></i></NavLink></li>
        
         <a href="#" id="close"><i className="fa-solid fa-xmark"></i></a>
        </ul>
        
    </div>
    <div id="mobil">
        <a href="Cart.html"><i className="fa-sharp fa-solid fa-cart-shopping"></i></a>
        <i id="bar" className="fas fa-outdent"></i>
   
    </div>
</section>
  )
}

export default NavBar