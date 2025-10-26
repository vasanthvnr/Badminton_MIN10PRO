import "../Styles/Home.css"
import image from "../Assets/Image-1.png"
function Home() {

    return (
        <div className="home">
            <div className="home-main">
                <div className="home-img">
                    <img src={image} />
                </div>
                <div className="home-text">
                    <h1>MANIKANDAN - PROFESSIONAL BADMINTON COACH</h1>
                    <p>With over 16 years of experience as a badminton player and coach, I bring a wealth of expertise and passion to the court. My coaching career includes:</p>
                    <p>2 years as a Chief Analysis Coach abroad, focusing on elite player development and advanced strategies.</p>
                    <p>5+ years as a Head Coach, leading comprehensive training programs for aspiring athletes.</p>
                    <div className="home-button">
                        <button onclick="location.href='./About.js">About Me</button>
                    </div>
                </div>
            </div>



        </div>
    );
}
export default Home