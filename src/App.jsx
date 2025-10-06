import { createBrowserRouter, 
  createRoutesFromElements,
   Outlet,
   Route,
  } 
from "react-router";
import { RouterProvider } from "react-router";
import Home from "./components/Home/Home";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Shop from "./components/Shop/shop";
import Blog from "./components/Blog/Blog";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Cart from "./components/Cart/Cart";

const Layout = () => {
  return (
    <div>
   <NavBar/>
      <Outlet />
     <Footer/>
    </div>
  );
};
const  App= ()=> { 

  const router = createBrowserRouter(createRoutesFromElements(
    <Route>
    <Route  element={<Layout/>}>
      <Route index element={<Home/>}/>
      <Route path="/Shop" element={<Shop/>}/>
      <Route path="/Blog" element={<Blog/>}/>
      <Route path="/About" element={<About/>}/>
     <Route path="/Contact" element={<Contact/>}/>
     <Route path="/Cart" element={<Cart/>}/>
    </Route>
    </Route>
  ));
  return (
      <div>
        <RouterProvider router={router}/>
    </div>
  )
}

export default App
