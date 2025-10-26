import { useState, useEffect } from "react";
import "../Styles/Course.css";
import qrcode from "../Assets/download.png";
import { useNavigate } from "react-router-dom";
function Course() {
    const [courseData, setCourseData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [open, setOpen] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [paymentDetails, setPaymentDetails] = useState({
        userEmail: "",
        utrNumber: "",
        screenshot: null,
        screenshotPreview: null
    });
    const navigate = useNavigate();

    // Load email from localStorage
    useEffect(() => {
        const emailFromStorage = localStorage.getItem("email") || "";
        setPaymentDetails((prev) => ({
            ...prev,
            userEmail: emailFromStorage,
        }));
    }, []);

    // Fetch courses data
    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await fetch("http://localhost:8000/api/courses");
                const data = await response.json();
                if (response.ok) {
                    setCourseData(data);
                } else {
                    setError("Failed to fetch course data.");
                }
            } catch (err) {
                setError("An error occurred while fetching courses.");
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);

    const handleOpen = (course) => {
        const loginStatus = localStorage.getItem("login");
        if (loginStatus === "true") {
            setSelectedCourse(course);
            setOpen(true);
        }
        else {
            alert("Please login to buy courses.");
            navigate("/login"); 

        }


    };

    const handleClose = () => {
        setOpen(false);
        setSelectedCourse(null);
        setPaymentDetails(prev => ({
            ...prev,
            utrNumber: "",
            screenshot: null,
            screenshotPreview: null
        }));
    };

    const handleScreenshotChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPaymentDetails(prev => ({
                    ...prev,
                    screenshot: file,
                    screenshotPreview: reader.result
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handlePaymentSubmit = async () => {
        if (!paymentDetails.utrNumber || !paymentDetails.screenshot) {
            alert("Please enter UTR number and upload payment screenshot.");
            return;
        }

        try {
            const formData = new FormData();
            formData.append("userEmail", paymentDetails.userEmail);
            formData.append("productId", selectedCourse._id);
            formData.append("productCost", selectedCourse.newPrice);
            formData.append("utrNumber", paymentDetails.utrNumber);
            formData.append("paymentImage", paymentDetails.screenshot);

            const response = await fetch("http://localhost:8000/api/payments", {
                method: "POST",
                body: formData, // No Content-Type header needed for FormData
            });

            if (response.ok) {
                alert("Payment submitted successfully!");
                handleClose();
            } else {
                const errorData = await response.json();
                alert(errorData.message || "Payment submission failed.");
            }
        } catch (err) {
            console.error("Error processing payment:", err);
            alert("An error occurred while processing payment.");
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="course">
            <div className="course-text">
                <h1>Courses</h1>
            </div>
            <div className="course-card">
                {courseData.map((course) => (
                    <div className="card-main" key={course.id}>
                        <div className="img">
                            <img
                                src={`http://localhost:8000/uploads/${course.image}`}
                                alt={course.courseName}
                            />
                        </div>
                        <div className="text-h1">
                            <h1>{course.courseName}</h1>
                        </div>
                        <div className="text-price">
                            <p>
                                <span className="old-price">₹{course.oldPrice}</span>{" "}
                                <span className="new-price">₹{course.newPrice}</span>
                            </p>
                        </div>
                        <div className="text">
                            <p>{course.description}</p>
                        </div>
                        <div className="button">
                            <button onClick={() => handleOpen(course)}>Buy Now</button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Payment Modal */}
            {open && selectedCourse && (
                <div className="payment-modal-overlay">
                    <div className="payment-modal">
                        <h2>Payment for {selectedCourse.courseName}</h2>
                        <div className="payment-content">
                            <div className="qr-section">
                                <p>Scan the QR Code to Pay</p>
                                <img src={qrcode} alt="QR Code" className="qr-image" />
                                <p className="qr-price">Amount: ₹{selectedCourse.newPrice}</p>
                            </div>

                            <form onSubmit={(e) => e.preventDefault()} className="payment-form">
                                <div>
                                    <label>Screenshot:</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleScreenshotChange}
                                        required
                                    />
                                </div>
                                <div>
                                    <label>UTR Number:</label>
                                    <input
                                        type="text"
                                        value={paymentDetails.utrNumber}
                                        onChange={(e) =>
                                            setPaymentDetails({
                                                ...paymentDetails,
                                                utrNumber: e.target.value,
                                            })
                                        }
                                        required
                                        placeholder="Enter transaction UTR number"
                                    />
                                </div>
                                <div className="payment-buttons">
                                    <button type="button" onClick={handlePaymentSubmit}>
                                        Submit Payment
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleClose}
                                        className="cancel-button"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Course;