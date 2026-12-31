"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    storeName: "StyleCart",
    email: "stylecart@gmail.com",
    phone: "03001234567",
    address: "Lahore, Pakistan",
    currency: "PKR",
    language: "English",
    timezone: "Asia/Karachi",
    emailNotifications: true,
    orderNotifications: true,
    stockNotifications: false,
  });

  const [password, setPassword] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSettings({
      ...settings,
      [name]: value,
    });
  };

  const handleToggle = (name) => {
    setSettings({
      ...settings,
      [name]: !settings[name],
    });
  };

  const saveSettings = (e) => {
    e.preventDefault();
    setMessage("Settings saved successfully!");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  const changePassword = (e) => {
    e.preventDefault();

    if (!password.current || !password.new || !password.confirm) {
      alert("Please fill all password fields.");
      return;
    }

    if (password.new.length < 8) {
      alert("New password must contain at least 8 characters.");
      return;
    }

    if (password.new !== password.confirm) {
      alert("New password and confirm password do not match.");
      return;
    }

    alert("Password change request validated. Backend authentication is required to update it.");

    setPassword({
      current: "",
      new: "",
      confirm: "",
    });
  };

  return (
    <div className="settings-page">

      {/* Header */}

      <div className="settings-header">
        <div>
          <h1>Admin Settings</h1>
          <p>Manage your store information and preferences.</p>
        </div>
      </div>

      {message && (
        <div className="settings-success">
          ✓ {message}
        </div>
      )}

      <form onSubmit={saveSettings}>

        {/* Store Information */}

        <div className="settings-card">
          <div className="settings-card-heading">
            <h2>Store Information</h2>
            <p>Manage your basic store details.</p>
          </div>

          <div className="settings-grid">

            <div className="settings-field">
              <label>Store Name</label>
              <input
                type="text"
                name="storeName"
                value={settings.storeName}
                onChange={handleChange}
              />
            </div>

            <div className="settings-field">
              <label>Store Email</label>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
              />
            </div>

            <div className="settings-field">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
              />
            </div>

            <div className="settings-field">
              <label>Store Address</label>
              <input
                type="text"
                name="address"
                value={settings.address}
                onChange={handleChange}
              />
            </div>

          </div>
        </div>

        {/* General Settings */}

        <div className="settings-card">
          <div className="settings-card-heading">
            <h2>General Settings</h2>
            <p>Configure your store's regional preferences.</p>
          </div>

          <div className="settings-grid">

            <div className="settings-field">
              <label>Currency</label>

              <select
                name="currency"
                value={settings.currency}
                onChange={handleChange}
              >
                <option value="PKR">Pakistani Rupee (PKR)</option>
                <option value="USD">US Dollar (USD)</option>
                <option value="GBP">British Pound (GBP)</option>
                <option value="EUR">Euro (EUR)</option>
              </select>
            </div>

            <div className="settings-field">
              <label>Language</label>

              <select
                name="language"
                value={settings.language}
                onChange={handleChange}
              >
                <option value="English">English</option>
                <option value="Urdu">Urdu</option>
              </select>
            </div>

            <div className="settings-field">
              <label>Timezone</label>

              <select
                name="timezone"
                value={settings.timezone}
                onChange={handleChange}
              >
                <option value="Asia/Karachi">Pakistan (UTC+5)</option>
                <option value="Asia/Dubai">Dubai (UTC+4)</option>
                <option value="Europe/London">London</option>
                <option value="America/New_York">New York</option>
              </select>
            </div>

          </div>
        </div>

        {/* Notification Settings */}

        <div className="settings-card">
          <div className="settings-card-heading">
            <h2>Notification Preferences</h2>
            <p>Control which notifications you want to receive.</p>
          </div>

          <div className="settings-options">

            <div className="settings-option">
              <div>
                <h3>Email Notifications</h3>
                <p>Receive important updates through email.</p>
              </div>

              <label className="settings-switch">
                <input
                  type="checkbox"
                  checked={settings.emailNotifications}
                  onChange={() => handleToggle("emailNotifications")}
                />
                <span></span>
              </label>
            </div>

            <div className="settings-option">
              <div>
                <h3>Order Notifications</h3>
                <p>Receive notifications about new orders.</p>
              </div>

              <label className="settings-switch">
                <input
                  type="checkbox"
                  checked={settings.orderNotifications}
                  onChange={() => handleToggle("orderNotifications")}
                />
                <span></span>
              </label>
            </div>

            <div className="settings-option">
              <div>
                <h3>Low Stock Notifications</h3>
                <p>Get alerts when product stock is running low.</p>
              </div>

              <label className="settings-switch">
                <input
                  type="checkbox"
                  checked={settings.stockNotifications}
                  onChange={() => handleToggle("stockNotifications")}
                />
                <span></span>
              </label>
            </div>

          </div>
        </div>

        <button type="submit" className="settings-save-btn">
          Save Changes
        </button>

      </form>

      {/* Password Settings */}

      <div className="settings-card password-card">
        <div className="settings-card-heading">
          <h2>Security Settings</h2>
          <p>Manage your account password.</p>
        </div>

        <form onSubmit={changePassword}>

          <div className="settings-grid">

            <div className="settings-field">
              <label>Current Password</label>
              <input
                type="password"
                value={password.current}
                onChange={(e) =>
                  setPassword({ ...password, current: e.target.value })
                }
                placeholder="Enter current password"
              />
            </div>

            <div className="settings-field">
              <label>New Password</label>
              <input
                type="password"
                value={password.new}
                onChange={(e) =>
                  setPassword({ ...password, new: e.target.value })
                }
                placeholder="Enter new password"
              />
            </div>

            <div className="settings-field">
              <label>Confirm New Password</label>
              <input
                type="password"
                value={password.confirm}
                onChange={(e) =>
                  setPassword({ ...password, confirm: e.target.value })
                }
                placeholder="Confirm new password"
              />
            </div>

          </div>

          <button type="submit" className="password-change-btn">
            Change Password
          </button>

        </form>
      </div>

    </div>
  );
}