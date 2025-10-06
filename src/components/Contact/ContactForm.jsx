import { c1, c2, c3 } from "../../assets/img"


const ContactForm = () => {
  return (
    <section id="form_deatails" className="section-p1">
        <form action="">
            <span>LEAVE A MESSAGE</span>
            <h2>We Love To Hear From You</h2>
            <input type="text" placeholder="Your Name"/>
            <input type="text" placeholder="E-mail"/>
            <input type="text" placeholder="Subject"/>
            <textarea name="" id="" cols="30" rows="10"  placeholder="TYour Message"></textarea>
            <button className="normal">Submit</button>
        </form>

        <div className="people">
            <div>
                <img src={c1} alt=""/>
                <p>
                    <span>John Doe</span>
                    <br/> Senior Marketing Manager
                    <br/> Phone: +0001230007788
                    <br/> Email: Concate@gmail.com
                    </p>
            </div>

            <div>
                <img src={c2} alt=""/>
                <p>
                    <span>Wiliam Smith</span>
                    <br/> Senior Marketing Manager
                    <br/> Phone: +0001230007788
                    <br/> Email: Concate@gmail.com
                    </p>
            </div>

            <div>
                <img src={c3}alt=""/>
                <p>
                    <span>Emama Stone</span>
                    <br/> Senior Marketing Manager
                    <br/> Phone: +0001230007788
                    <br/> Email: Concate@gmail.com
                    </p>
            </div>
        </div>
        
     </section>
  )
}

export default ContactForm