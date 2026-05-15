import React, { useState } from "react";
import contact from "../assets/contactus.png";
import "../css/contactForm.css";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Please enter your name";

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.subject.trim()) newErrors.subject = "Please enter a subject";
    if (!formData.message.trim())
      newErrors.message = "Please enter your message";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [id]: "",
    }));

    setSuccessMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setSuccessMessage("✔ Message Sent Successfully!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="contact">
      <div className="container">
        <div className="section-header text-center">
          <h3>Get In Touch</h3>
          <h2>Contact for any query</h2>
        </div>

        <div className="contact-img">
          <img src={contact} alt="Contact us" />
        </div>

        <div className="contact-form modern-contact-form">
          {successMessage && <div className="sent">{successMessage}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="control-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                />
                {errors.name && <p className="text-danger">{errors.name}</p>}
              </div>

              <div className="control-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
                {errors.email && <p className="text-danger">{errors.email}</p>}
              </div>
            </div>

            <div className="control-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                placeholder="How can we help?"
                value={formData.subject}
                onChange={handleChange}
              />
              {errors.subject && (
                <p className="text-danger">{errors.subject}</p>
              )}
            </div>

            <div className="control-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
              ></textarea>
              {errors.message && (
                <p className="text-danger">{errors.message}</p>
              )}
            </div>

            <button className="btn btn-custom" type="submit">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactForm;
