import "../Styles/SinglesMultiFeedProgram.css"
import image from "../Assets/Image-4.png"
function SinglesMultiFeedProgram() {

    return (
        <div className="SinglesMultiFeedProgram">
            <h1>Singles Multi Feed Program</h1>
            <div className="SinglesMultiFeedProgram-main">
                <div className="SinglesMultiFeedProgram-img">
                    <img src={image} alt="" />
                </div>
                <div className="SinglesMultiFeedProgram-text">
                    <div className="SinglesMultiFeedProgram-section">
                        <h1>Singles Multi Feed Program</h1>
                        <p> <del>₹1500.00</del>  ₹499.00 </p>
                        <button>Add to Back</button>
                    </div>
                    <ul>
                        <li>
                            <p><span id="dot">•</span>This course will feature 28 singles drills and over 100 multi-shuttle feeding patterns, specifically tailored for intermediate, advanced, and elite players</p>
                        </li>

                        <li>
                            <p><span id="dot">•</span>The course is delivered through 1 recorded video that explain multi-shuttle drill pattern clearly, making it easy to follow while providing a challenging progression for high-level players</p>
                        </li>
                    </ul>
                </div>
            </div>



        </div>
    );
}
export default SinglesMultiFeedProgram