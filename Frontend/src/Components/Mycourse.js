import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Course.css";

function Mycourse() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const email = localStorage.getItem("email");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/userCourses/email/${email}`);
        const data = await res.json();

        if (res.ok) {
          setCourses(data);
        } else {
          console.error(data.message || "Failed to fetch courses");
        }
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    if (email) fetchCourses();
  }, [email]);

  const handleView = (course) => {
    setSelectedCourse(course);
  };

  const handleBack = () => {
    setSelectedCourse(null);
  };

  return (
    <div className="course">
      <div className="course-text">
        <h1>My Courses</h1>
      </div>

      {loading ? (
        <p style={{ textAlign: "center" }}>Loading...</p>
      ) : selectedCourse ? (
        <div className="course-video-view">
          <button onClick={handleBack} className="back-button">
            &larr; Back to Courses
          </button>
          <div className="video-container">
            <h2>{selectedCourse.courseDetails.courseName}</h2>
            <video
              controls
              controlsList="nodownload noremoteplayback"
              disablePictureInPicture
              disableRemotePlayback
              className="video-player"
              style={{ width: "100%", height: "auto" }}
            >
              <source
                src={`http://localhost:8000/uploads/${selectedCourse.courseDetails.video}`}
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
            <div className="video-description">
              <h3>About this course</h3>
              <p>{selectedCourse.courseDetails.description}</p>
            </div>
          </div>
        </div>
      ) : courses.length === 0 ? (
        <div className="no-courses-found">
          <h1>No Courses Found</h1>
          <p>Please enroll in a course to view it here.</p>
          <button onClick={() => navigate("/prepare-like-a-pro")}>Explore Courses</button>
        </div>
      ) : (
        <div className="course-card">
          {courses.map((item) => (
            <div className="card-main" key={item.courseDetails._id}>
              <div className="img">
                <img
                  src={`http://localhost:8000/uploads/${item.courseDetails.image}`}
                  alt={item.courseDetails.courseName}
                />
              </div>
              <div className="text-h1">
                <h1>{item.courseDetails.courseName}</h1>
              </div>
              <div className="text">
                <p>{item.courseDetails.description}</p>
              </div>
              <div className="button">
                {item.paymentDetails.status === "Approved" ? (
                  <button onClick={() => handleView(item)}>
                    View Course
                  </button>
                ) : (
                  <button disabled style={{ backgroundColor: "red", cursor: "not-allowed" }}>
                    Payment {item.paymentDetails.status}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Mycourse;