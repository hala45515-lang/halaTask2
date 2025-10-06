import { Link } from "react-router"
import { b1, b2, b3, b4, b5, b6, b7, } from "../../assets/img"


const BlogSection = () => { 
    const blogs= [
        { id:1, img :b1, title: "The Cotton-Jesrey Zip-UP Hoodie",
            p:"Lorem ipsum dolor sit amet consectetur adipisicing elit  Atque culpa fuga laborum velit aut,ut, hic ducimus nesciunt temporibus commodi placeat earum, doloremque deserunt. Aliquam animi explicabo cupiditate optio! Maiores." 
        ,h1:1301},
        {id:2,img :b2, title: "The Cotton-Jesrey Zip-UP Hoodie",
         p:"Lorem ipsum dolor sit amet consectetur adipisicing elit Atque culpa fuga laborum velit aut, ut, hic ducimus nesciunt temporibus commodi placeat earum, doloremque deserunt. Aliquam animi explicabo cupiditate optio Maiores"
        ,h1:1301},
        {id:3,img :b3, title: "Save Money",
            p:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque culpa fuga laborum velit aut, ut, hic ducimus nesciunt temporibus commodi placeat earum, doloremque deserunt.Aliquam animi explicabo cupiditate optio! Maiores"
        ,h1:1301},
        {id:4,img :b4, title: "Promotions",
             p:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque culpa fuga laborum velit aut, ut,  hic ducimus nesciunt temporibus commodi placeat earum, doloremque deserunt. Aliquam animi explicabo cupiditate optio! Maiores"
        ,h1:1301},
        {id:5,img :b5, title: "Happy Sall",
             p:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque culpa fuga laborum velit aut, ut, hic ducimus nesciunt temporibus commodi placeat earum, doloremque deserunt. Aliquam animi explicabo cupiditate optio! Maiores"
        ,h1:1301},
        {id:6,img :b6, title: "F24/7 Support",
             p:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque culpa fuga laborum velit aut, ut, hic ducimus nesciunt temporibus commodi placeat earum, doloremque deserunt.Aliquam animi explicabo cupiditate optio! Maiores"
        ,h1:1301},
        {id:7,img :b7, title: "F24/7 Support",
             p:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque culpa fuga laborum velit aut, ut, hic ducimus nesciunt temporibus commodi placeat earum, doloremque deserunt.Aliquam animi explicabo cupiditate optio! Maiores"
        ,h1:1301},
       
    ]

  return (
    <section id="blog" >
    

{blogs.map((item)  =>(
    <div key={item.id} className="blog-box">
    <div className="blog-imag">
        <img src={item.img} alt=""/>
    </div>

    <div className="blog-details">
        <h4>{item.title}</h4>
        <p>{item.p}</p>
        <Link>CONTINUE READING</Link>
    </div>
    <h1>{item.h1}</h1>
</div>
))}

</section>
  )
}

export default BlogSection