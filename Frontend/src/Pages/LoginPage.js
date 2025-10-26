import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import "../Styles/Register.css";
import { useNavigate } from 'react-router-dom';

function LoginPage() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [forgotEmail, setForgotEmail] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);
    const [showForgotPassword, setShowForgotPassword] = useState(false);
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [showResetPassword, setShowResetPassword] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        if (!formData.email || !formData.password) {
            setError("Please enter both email and password.");
            setLoading(false);
            return;
        }

        try {
            const response = await fetch("http://localhost:8000/api/users/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem("userName", data.user.name);
                localStorage.setItem("email", data.user.email);
                localStorage.setItem("type", data.type);
                localStorage.setItem("login", true)
                const usertyple = data.user.type;
                if (usertyple === "admin") {
                    navigate("/admin");
                } else {
                    navigate("/");
                }
            } else {
                setError(data.message || "An error occurred during login.");
            }
        } catch (error) {
            setError("Something went wrong. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    const handleForgotPassword = async () => {
        if (!forgotEmail) {
            setError("Please enter your email address.");
            return;
        }

        setLoading(true);
        setError("");
        
        try {
            const response = await fetch("http://localhost:8000/api/users/forgot-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email: forgotEmail }),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess("OTP sent to your email. Please check your inbox.");
                setShowResetPassword(true);
            } else {
                setError(data.error || "Failed to send OTP.");
            }
        } catch (error) {
            setError("Something went wrong. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async () => {
        if (!otp || !newPassword) {
            setError("Please enter both OTP and new password.");
            return;
        }

        setLoading(true);
        setError("");
        
        try {
            const response = await fetch("http://localhost:8000/api/users/reset-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ 
                    email: forgotEmail,
                    otp: otp,
                    newPassword: newPassword 
                }),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess("Password reset successfully. You can now login with your new password.");
                setShowForgotPassword(false);
                setShowResetPassword(false);
            } else {
                setError(data.error || "Failed to reset password.");
            }
        } catch (error) {
            setError("Something went wrong. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-container">
            <div className="register-card">
                {!showForgotPassword ? (
                    <>
                        <h1 className="register-title">Welcome back!</h1>
                        <form onSubmit={handleSubmit} className="register-form">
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

                            <div className="forgot-password" style={{ display: "flex", justifyContent: "space-between" }}>
                                <label className="terms-forgot">
                                    <span onClick={() => setShowForgotPassword(true)} style={{ cursor: "pointer" }}>
                                        Forgot password?
                                    </span>
                                </label>
                                <label className="terms-forgot">
                                    <a href="/register" style={{ textDecoration: "none" }}>
                                        Create new Account
                                    </a>
                                </label>
                            </div>

                            <button type="submit" className="submit-btn" disabled={loading}>
                                {loading ? "Logging in..." : "Login"}
                            </button>
                        </form>
                    </>
                ) : (
                    <>
                        <h1 className="register-title">Reset Password</h1>
                        {!showResetPassword ? (
                            <div className="register-form">
                                <label>Enter your email:</label>
                                <input
                                    type="email"
                                    value={forgotEmail}
                                    onChange={(e) => setForgotEmail(e.target.value)}
                                    required
                                />
                                <button 
                                    onClick={handleForgotPassword} 
                                    className="submit-btn" 
                                    disabled={loading}
                                >
                                    {loading ? "Sending OTP..." : "Send OTP"}
                                </button>
                                <button 
                                    onClick={() => setShowForgotPassword(false)} 
                                    className="submit-btn secondary"
                                >
                                    Back to Login
                                </button>
                            </div>
                        ) : (
                            <div className="register-form">
                                <label>Enter OTP:</label>
                                <input
                                    type="text"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    required
                                />
                                <label>New Password:</label>
                                <div className="input-with-icon">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        required
                                    />
                                    <span
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="eye-icon"
                                    >
                                        <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                                    </span>
                                </div>
                                <button 
                                    onClick={handleResetPassword} 
                                    className="submit-btn" 
                                    disabled={loading}
                                >
                                    {loading ? "Resetting..." : "Reset Password"}
                                </button>
                                <button 
                                    onClick={() => {
                                        setShowForgotPassword(false);
                                        setShowResetPassword(false);
                                    }} 
                                    className="submit-btn secondary"
                                >
                                    Back to Login
                                </button>
                            </div>
                        )}
                    </>
                )}

                {error && <div className="error-message" style={{textAlign:"center",color:"red"}}>{error}</div>}
                {success && <div className="success-message" style={{textAlign:"center",color:"green"}}>{success}</div>}
            </div>
        </div>
    );
}

export default LoginPage;