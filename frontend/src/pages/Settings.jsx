
import { useState } from "react";
import "./Settings.css";

function Settings() {
  const [projectName, setProjectName] = useState("FinOpsFlow");
  const [currency, setCurrency] = useState("USD");
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h2>Application Settings</h2>
        <p>Manage your FinOpsFlow preferences and configuration.</p>
      </div>

      <section className="settings-card">
        <h3>Project Information</h3>

        <label>Project Name</label>
        <input
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
        />

        <label>Application</label>
        <input value="Cloud Cost Intelligence" readOnly />
      </section>

      <section className="settings-card">
        <h3>Cost Preferences</h3>

        <label>Display Currency</label>
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
        >
          <option value="USD">USD ($)</option>
          <option value="INR">INR (₹)</option>
          <option value="EUR">EUR (€)</option>
        </select>

        <p className="settings-note">
          Currency preference is for display settings only.
          Existing cost values are not converted.
        </p>
      </section>

      <section className="settings-card">
        <h3>Notifications</h3>

        <label className="notification-option">
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
          />
          Enable application notifications
        </label>
      </section>

      <section className="settings-card">
        <h3>System Information</h3>
        <p>Application: FinOpsFlow</p>
        <p>Backend API: http://127.0.0.1:5000</p>
        <p>Database: SQLite</p>
      </section>
    </div>
  );
}

export default Settings;
