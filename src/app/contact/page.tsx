"use client"
import { useState } from "react";

export default function Contact () {
    const [form, setForm] = useState({ fullname: "", email: "", message: "" });
    const [status, setStatus] = useState("");
  
    const handleChange = (e: { target: { name: string; value: string; }; }) => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };
  
    const handleSubmit = async (e: { preventDefault: () => void; }) => {
      e.preventDefault();
      setStatus("Sending...");
      try {
        const res = await fetch("/api/contacts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
  
        const data = await res.json();
        if (res.ok) {
          setStatus("✅ Message sent successfully!");
          setForm({ fullname: "", email: "", message: "" });
        } else {
          setStatus("❌ " + data.message);
        }
      } catch (err) {
        setStatus("❌ Failed to send message");
      }
    };
  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 space-y-4 shadow-md rounded-2xl bg-white">
    <h2 className="text-2xl font-bold">Contact Us</h2>

    <input
      type="text"
      name="fullname"
      value={form.fullname}
      onChange={handleChange}
      placeholder="Full Name"
      className="w-full p-2 border rounded"
      required
    />

    <input
      type="email"
      name="email"
      value={form.email}
      onChange={handleChange}
      placeholder="Email"
      className="w-full p-2 border rounded"
      required
    />

    <textarea
      name="message"
      value={form.message}
      onChange={handleChange}
      placeholder="Your Message"
      rows={Number(4)}
      className="w-full p-2 border rounded"
      required
    />

    <button
      type="submit"
      className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
    >
      Send
    </button>

    {status && <p className="text-sm mt-2">{status}</p>}
  </form>
  )
}