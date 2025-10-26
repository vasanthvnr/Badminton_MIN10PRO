import "../Styles/Insta.css"
function Insta() {
    return (
        <div className="insta">
            <h1>Our Instagram</h1>
            <div className="insta-main">
                <div className="insta-video" >
                    <video controls>
                        <source src="https://videocdn.cdnpk.net/videos/96988d38-ea2a-4715-b1d9-7d8698d79abd/horizontal/previews/clear/small.mp4?token=exp=1743831217~hmac=d98f869384a0580239ad2bbc93802e976ed27f51f83d84d50e11a25974c79110" />
                    </video>
                </div>
                <div className="insta-video" >
                    <video controls>
                        <source src="https://videocdn.cdnpk.net/videos/93303e56-7684-5520-9da9-aa4d9a87738a/horizontal/previews/clear/small.mp4?token=exp=1743831217~hmac=1ab06b1322ac177a35a13c33d7d7d5434e778e2aea13fe7cb5f8b6fef501e493" />
                    </video>
                </div>
                <div className="insta-video" >
                    <video controls>
                        <source src="https://videocdn.cdnpk.net/videos/b3c55a58-7377-4265-a1c5-dbcf7cc099c5/horizontal/previews/clear/small.mp4?token=exp=1743831217~hmac=19d410bcbe1f2d830820e2cbcb85ac221ad1be8bf3dca5ecde58b1ada313711b" />
                    </video>
                </div>
            </div>
            <div className="youtube">
                <div className="youtube-main">
                    <h1>Badminton Smash Tutorial - <br/>Improve Your Power & Time </h1>
                    <iframe width="560" height="315" src="https://www.youtube.com/embed/DWsHRZFTqtk?si=am78wxqByVOLpkvl" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                </div>
            </div>
        </div>
    );
}
export default Insta;