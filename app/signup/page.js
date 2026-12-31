"use client";

import { useState } from "react";
import Link from "next/link";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (formData.password.length < 8) {
      alert("Password must be at least 8 characters long.");
      return;
    }

    alert("Account created successfully! Backend will be connected later.");
  };

  return (
    <section className="auth-page">

      <div className="auth-container">

        <div className="auth-left">
          <h1>Join StyleCart!</h1>

          <p>
            Create your account and enjoy a personalized
            shopping experience with the latest fashion trends.
          </p>

          <div className="auth-decoration">
            <span>Exclusive Deals</span>
            <span>Latest Fashion</span>
            <span>Easy Shopping</span>
          </div>
        </div>

        <div className="auth-right">

          <div className="auth-heading">
            <h2>Create Your Account</h2>
            <p>Fill in your details to get started.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="auth-form-group">
              <label>Full Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="auth-form-group">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="auth-form-group">
              <label>Phone Number</label>

              <input
                type="tel"
                name="phone"
                placeholder="03XXXXXXXXX"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="auth-form-group">
              <label>Password</label>

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="auth-form-group">
              <label>Confirm Password</label>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="auth-submit-btn">
              Create Account
            </button>

          </form>

          <div className="auth-footer">
            <p>
              Already have an account?
              <Link href="/login"> Login</Link>
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}