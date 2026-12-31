"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      setLoading(true);

      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert("Login successful! Welcome to StyleCart.");
        router.push("/account");
      } else {
        setMessage(data.message);
      }

    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">

      <div className="auth-container">

        <div className="auth-left">
          <h1>Welcome Back!</h1>

          <p>
            Discover the latest fashion trends and shop
            your favourite styles with StyleCart.
          </p>

          <div className="auth-decoration">
            <span>Style</span>
            <span>Comfort</span>
            <span>Confidence</span>
          </div>
        </div>

        <div className="auth-right">

          <div className="auth-heading">
            <h2>Login to Your Account</h2>
            <p>Enter your details to continue shopping.</p>
          </div>

          {message && (
            <div className="auth-message">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>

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
              <label>Password</label>

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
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

            <div className="auth-options">
              <label>
                <input type="checkbox" />
                Remember me
              </label>

              <Link href="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <div className="auth-footer">
            <p>
              Don't have an account?
              <Link href="/register"> Create Account</Link>
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}