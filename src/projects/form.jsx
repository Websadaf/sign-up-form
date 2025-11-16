import React, { useState } from "react";
import "./form.css";

const Form = () => {
  const [formData, setFormData] = useState({
    firstname: "",
    surname: "",
    email: "",
    password: "",
    day: "",
    month: "",
    year: "",
    gender: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {

    
    alert("Signup Successful!");
  };

  return (
    <div className="fb-container">
      <div className="fb-card">
        <h1>Create a new account</h1>
        <p className="subtitle">It is quick and easy.</p>
        <hr />

        <form onSubmit={handleSubmit} className="fb-form">

          <div className="name-fields">
            <input
              type="text"
              name="firstname"
              placeholder="First name"
              value={formData.firstname}
              onChange={handleChange}
            />

            <input
              type="text"
              name="surname"
              placeholder="Surname"
              value={formData.surname}
              onChange={handleChange}
            />
          </div>

          <input
            type="email"
            name="email"
            placeholder="Mobile number or email address"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="New password"
            value={formData.password}
            onChange={handleChange}
          />

          <label className="label-title">Date of birth</label>
          <div className="dob-fields">
            <select name="day" value={formData.day} onChange={handleChange}>
              <option value="">Day</option>
              {[...Array(31)].map((_, i) => (
                <option key={i} value={i + 1}>{i + 1}</option>
              ))}
            </select>

            <select name="month" value={formData.month} onChange={handleChange}>
              <option value="">Month</option>
              {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(
                (m, i) => (
                  <option key={i} value={m}>{m}</option>
                )
              )}
            </select>

            <select name="year" value={formData.year} onChange={handleChange}>
              <option value="">Year</option>
              {Array.from({ length: 100 }, (_, i) => 2025 - i).map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>

          <label className="label-title">Gender</label>
          <div className="gender-fields">
            <label>
              Female
              <input
                type="radio"
                name="gender"
                value="Female"
                onChange={handleChange}
              />
            </label>

            <label>
              Male
              <input
                type="radio"
                name="gender"
                value="Male"
                onChange={handleChange}
              />
            </label>

            <label>
              Custom
              <input
                type="radio"
                name="gender"
                value="Custom"
                onChange={handleChange}
              />
            </label>
          </div>

          <p className="info-text">
            By clicking Sign Up, you agree to our Terms, Privacy Policy and Cookies Policy.
          </p>

          <button type="submit" className="signup-btn">Sign Up</button>
        </form>
      </div>
    </div>
  );
};

export default Form