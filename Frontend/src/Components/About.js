import "../Styles/About.css"
import image from "../Assets/Image-5.jpg";
function About() {

    return (
        <div className="about">
            <h1>Nice to meet you</h1>
            <div className="about-main">
                <div className="about-img">
                    <img src={image} alt="" />
                </div>
                <div className="about-text">
                    <div className="about-section">
                      <p>With over 16 years of experience as a passionate badminton player and dedicated coach, I bring a deep understanding of the game and a commitment to helping athletes reach their full potential</p>
                    </div>
                    <ul>
                        <li>
                            <p><span id="dot">•</span>Chief Analysis Coach Abroad (2 Years): I’ve worked with elite players, specializing in player development and advanced strategies to sharpen their competitive edge</p>
                        </li>

                        <li>
                            <p><span id="dot">•</span>Head Coach (5+ Years): I’ve led comprehensive training programs designed to nurture aspiring athletes, focusing on technical skills, mental toughness, and game intelligence</p>
                        </li>
                    </ul>
                    <p>I’ve personally experienced the challenges and sacrifices this journey demands, and I understand what it feels like to navigate it alone. That’s why I’m here—to guide, support, and inspire you every step of the way. You’re not alone in this; together, we’ll unlock your true potential on and off the court!</p>
                </div>
            </div>



        </div>
    );

}
export default About;