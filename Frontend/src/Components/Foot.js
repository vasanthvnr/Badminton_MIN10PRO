import logo from "../Assets/Logo.png"
import Image from "../Assets/Image-3.png"
import "../Styles/Footer.css"
function Footer(){
    return(
        <footer>
            <div className="footer-text">
                <img src={logo}/>
                <h1>Have Any Questions ?</h1>
                <p>If You Have Any Questions About The Badminton, Feel Free To Contact Us</p>
                <button>Contact Us</button>
            </div>
            <div className="footer-img">
                <img src={Image}/>
            </div>
        </footer>
    );
}
export default Footer;