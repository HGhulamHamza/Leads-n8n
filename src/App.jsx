import { useState } from "react";
import { FaUser, FaEnvelope, FaPhone } from "react-icons/fa";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const webhookURL =
    "https://YOUR_N8N_DOMAIN/webhook/lead-capture"; // 🔴 replace later

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const url = `${webhookURL}?name=${encodeURIComponent(
        form.name
      )}&email=${encodeURIComponent(form.email)}&phone=${encodeURIComponent(
        form.phone
      )}`;

      const res = await fetch(url);

      if (res.ok) {
        setMessage("✅ Form submitted successfully!");
        setForm({ name: "", email: "", phone: "" });
      } else {
        setMessage("❌ Failed to submit form.");
      }
    } catch (error) {
      setMessage("❌ Error connecting to server.");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Lead Capture Form</h2>
        <p>Fill your details below</p>

        <form onSubmit={handleSubmit}>
          <div className="inputBox">
            <FaUser />
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="inputBox">
            <FaEnvelope />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="inputBox">
            <FaPhone />
            <input
              type="text"
              name="phone"
              placeholder="Enter your phone number"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit"}
          </button>

          {message && <p className="msg">{message}</p>}
        </form>
      </div>
    </div>
  );
}