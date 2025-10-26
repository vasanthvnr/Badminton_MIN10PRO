import M from "../Assets/M.jpg"
import image from "../Assets/Image-2.png"
import "../Styles/Prepare.css"
function Prepare() {
    return (
        <div className="program">
            <div className="program-text">
                <h1>Prepare Like a Pro</h1>
            </div>
            <div className="program-card">
                <div className="card-main">
                    <div className="img">
                        <img src={M} />
                    </div>
                    <div className="text">
                        <p>Learn powerful visualization techniques and mental strategies to stay calm, focused, and confident during your match</p>
                    </div>
                </div>
                <div className="card-main">
                    <div className="img">
                        <img src={M} />
                    </div>
                    <div className="text">
                        <p>Carbs provide energy for intense rallies, proteins aid in muscle recovery, and hydration keeps you sharp. Include fruits, vegetables, and whole grains for long-lasting stamina</p>
                    </div>
                </div>
                <div className="card-main">
                    <div className="img">
                        <img src={M} />
                    </div>
                    <div className="text">
                        <p>Review your opponent by identifying their strengths, weaknesses, and patterns. Observe their reactions under pressure and how they handle deceptions</p>
                    </div>
                </div>
                <div className="card-main">
                    <div className="img">
                        <img src={M} />
                    </div>
                    <div className="text">
                        <p>Mental imagery or visualization is a powerful tool in badminton. Picture yourself confidently executing your game plan—perfect footwork, precise shots, and sharp decision-making</p>
                    </div>
                </div>
            </div>
            <div className="program-section">
                <div className="section-main">
                    <div className="section-img">
                        <img src={image} />
                    </div>
                    <div className="section-text" id="section-text">
                        <p>Learn how to fuel your body and stay hydrated before, during and after the match to maintain optimal energy levels</p>
                        <p>Review your strategy and opponent’s strengths and weaknesses</p>
                        <p>Master the art of reviewing your opponent’s strengths and weaknesses and formulating an adaptable game plan that works for you</p>
                        <div className="section-button">
                            <button>View More</button>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
}
export default Prepare;