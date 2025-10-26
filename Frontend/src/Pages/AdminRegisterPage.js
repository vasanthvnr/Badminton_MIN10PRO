import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import "../Styles/Register.css";
import { useNavigate } from 'react-router-dom';

function AdminRegisterPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        agree: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false); // For loading state
    const [successMessage, setSuccessMessage] = useState(""); // For success message
    const navigate = useNavigate(); // For navigation

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccessMessage(""); // Clear previous success message

        if (formData.password !== formData.confirmPassword) {
            setError("These passwords do not match");
            return;
        }

        if (!formData.agree) {
            setError("You must agree to the terms");
            return;
        }

        setLoading(true); // Set loading state

        // Prepare data for the API request
        const payload = {
            name: formData.name,
            email: formData.email,
            password: formData.password,
            type: "admin",  
        };

        try {
            // Make the API call
            const response = await fetch("http://localhost:8000/api/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccessMessage("Registered successfully!");
                setTimeout(() => {
                    navigate("/login"); 
                }, 1000);
            } else {
                setError(data.message || "Registration failed. Please try again.");
            }
        } catch (err) {
            setError("An error occurred. Please try again.");
        } finally {
            setLoading(false); // Reset loading state
        }
    };

    return (
        <div className="register-container">
            <div className="register-card">
                <h1 className="register-title">Admin Register</h1>
                <form onSubmit={handleSubmit} className="register-form">
                    <label>Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={formData.name ? "valid" : ""}
                        required
                    />

                    <label>Email:</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={formData.email ? "valid" : ""}
                        required
                    />

                    <label>Password:</label>
                    <div className="input-with-icon">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className={formData.password ? "valid" : ""}
                            required
                        />
                        <span
                            onClick={() => setShowPassword(!showPassword)}
                            className="eye-icon"
                        >
                            <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                        </span>
                    </div>

                    <label>Confirm Password:</label>
                    <div className="input-with-icon">
                        <input
                            type={showConfirm ? "text" : "password"}
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className={
                                formData.confirmPassword &&
                                formData.password !== formData.confirmPassword
                                    ? "invalid"
                                    : formData.confirmPassword
                                    ? "valid"
                                    : ""
                            }
                            required
                        />
                        <span
                            onClick={() => setShowConfirm(!showConfirm)}
                            className="eye-icon"
                        >
                            <FontAwesomeIcon icon={showConfirm ? faEyeSlash : faEye} />
                        </span>
                    </div>

                    {error && <div className="error-message">{error}</div>}
                    {successMessage && <div className="success-message">{successMessage}</div>}

                    <label className="terms-label">
                        <input
                            type="checkbox"
                            name="agree"
                            checked={formData.agree}
                            onChange={handleChange}
                            required
                        />
                        <p>I hereby agree to all the Terms and Conditions mentioned{" "}</p>
                        <a href="/terms" target="_blank" rel="noopener noreferrer">here</a>
                    </label>

                    <button type="submit" className="submit-btn" disabled={loading}>
                        {loading ? "Signing Up..." : "Sign In"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AdminRegisterPage;
