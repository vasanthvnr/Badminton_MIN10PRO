import "../Styles/Contact.css";
import image from "../Assets/Image-5.jpg";
import { useState } from "react";

function Contact() {
  // State to manage form data
  const [formData, setFormData] = useState({
    name: "",
    mobileNumber: "",
    message: "",
    program: "",
  });

  // State for managing form submission status
  const [status, setStatus] = useState("");

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    try {
      const response = await fetch("http://localhost:8000/api/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("Message sent successfully!");
        setFormData({ name: "", mobileNumber: "", message: "", program: "" });
      } else {
        setStatus(`Error: ${data.error}`);
      }
    } catch (error) {
      setStatus("Error submitting form.");
    }
  };

  return (
    <div className="contact">
      <h1>Get In Touch Today</h1>
      <div className="contact-main">
        {/* Left Image */}
        <div className="contact-img">
          <img src={image} alt="Contact Banner" />
        </div>

        {/* Contact Form */}
        <div className="contact-form">
          <h2>Send Me a Message</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                id="name"
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                name="name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="mobile">Mobile Number *</label>
              <input
                id="mobile"
                type="tel"
                placeholder="Your Mobile Number"
                value={formData.mobileNumber}
                onChange={handleChange}
                name="mobileNumber"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                name="message"
                required
              ></textarea>
            </div>

            <div className="form-group">
              <label>Program *</label>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    name="program"
                    value="singles"
                    onChange={handleChange}
                    required
                  />
                  Singles Multi Feed Program
                </label>
                <label>
                  <input
                    type="radio"
                    name="program"
                    value="pro"
                    onChange={handleChange}
                  />
                  Prepare Like a Pro
                </label>
              </div>
            </div>
            {status && <p style={{fontSize:"20px",color:"green",textAlign:"center"}}>{status}</p>}
            <button type="submit">Submit</button>
            
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
