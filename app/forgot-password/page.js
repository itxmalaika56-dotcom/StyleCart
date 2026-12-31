"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email address.");
      return;
    }

    alert("Password reset link will be sent after backend integration!");
  };

  return (
    <section className="auth-page">
      <div className="auth-container">
        <div className="auth-right">
          <div className="auth-heading">
            <h1>Forgot Password?</h1>
            <p>
              Don't worry! Enter your email address and we'll help
              you reset your password.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="auth-form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="auth-submit-btn">
              Send Reset Link
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Remember your password?{" "}
              <Link href="/login">Back to Login</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}