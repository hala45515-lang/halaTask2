import Form from "../Form"
import ShopPagination from "../Shop/ShopPagination"
import BlogHero from "./BlogHero"
import BlogSection from "./BlogSection"


const Blog = () => {
  
  return (
    <div>
        <BlogHero/> 
        <BlogSection/>
        <ShopPagination/>
        <Form/>
    </div>
  )
}

export default Blog