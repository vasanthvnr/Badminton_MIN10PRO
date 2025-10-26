import M from "../Assets/M.jpg"
import image from "../Assets/Image-2.png"
import "../Styles/Program.css"
function Program() {
    return (
        <div className="program">
            <div className="program-text">
                <h1>Singles Multi Feed Program</h1>
            </div>
            <div className="program-card">
                <div className="card-main">
                    <div className="img">
                        <img src={M}  alt="" />
                    </div>
                    <div className="text">
                        <p>Coaches seeking advanced training ideas for their athletes - Intermediate, advanced, and elite badminton players.</p>
                    </div>
                </div>
                <div className="card-main">
                    <div className="img">
                        <img src={M} alt=""  />
                    </div>
                    <div className="text">
                        <p>Techniques for creating and mastering shuttle patterns - Effective three-corner and full-court drills to elevate players</p>
                    </div>
                </div>
                <div className="card-main">
                    <div className="img">
                        <img src={M} alt=""  />
                    </div>
                    <div className="text">
                        <p>28 Singles Drills, 150+ Multi-Shuttle Pattern Ideas, Designed for Intermediate to Elite Players.</p>
                    </div>
                </div>
                <div className="card-main">
                    <div className="img">
                        <img src={M} alt=""  />
                    </div>
                    <div className="text">
                        <p>Introduction & PDF Access & 75+ Pattern Creation Ideas & 50+ Three-Corner Connection Patterns & Full-Court Multi-Shuttle.</p>
                    </div>
                </div>
            </div>
            <div className="program-section">
                <div className="section-main">
                    <div className="section-img">
                        <img src={image} alt=""  />
                    </div>
                    <div className="section-text">
                        <p>Take Your Coaching & Badminton Knowledge to the Next Level!</p>
                        <p>Unlock Advanced Training Secrets with Expert Guidance</p>
                        <p>Easy-to-follow, practical insights that even new coaches can implement.</p>
                        <div className="section-button">
                            <button>View More</button>
                        </div>
                    </div>
                </div>



            </div>

        </div>
    );
}
export default Program;