"use client";

import { useState } from "react";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";

const initial = {
  fullName: "",
  phone: "",
  email: "",
  travelDate: "",
  people: "1",
  hotelCategory: "Deluxe",
  children: "0"
};

export default function BookingForm() {
  const [form, setForm] = useState(initial);
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!form.fullName.trim()) return setStatus({ type: "error", message: "Please enter your full name." });
    if (!phone || !isValidPhoneNumber(phone)) return setStatus({ type: "error", message: "Please enter a valid phone number." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setStatus({ type: "error", message: "Please enter a valid email address." });
    if (!form.travelDate || new Date(`${form.travelDate}T00:00:00`) <= today) return setStatus({ type: "error", message: "Please choose a future travel date." });
    if (Number(form.people) < 1) return setStatus({ type: "error", message: "Number of people must be at least 1." });

    const parsedPhone = phone.match(/^(\+\d{1,4})(.*)$/);
    const countryCode = parsedPhone ? parsedPhone[1] : "";
    const localPhone = parsedPhone ? parsedPhone[2].replace(/\s/g, "") : phone;

    setLoading(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, countryCode, phone: localPhone })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Submission failed.");

      setStatus({ type: "success", message: data.message });
      setForm(initial);
      setPhone("");
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="bookingForm" onSubmit={submit} noValidate>
      {status.message && (
        <div className={`formMessage ${status.type}`} role="status">
          <strong>{status.type === "success" ? "Enquiry received" : "Please check your details"}</strong>
          <span>{status.message}</span>
        </div>
      )}

      <div className="formRow">
        <label>Full Name *
          <input name="fullName" value={form.fullName} onChange={update} placeholder="Your full name" autoComplete="name" />
        </label>
        <label>Email *
          <input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" autoComplete="email" />
        </label>
      </div>

      <label>Contact Number *
        <PhoneInput defaultCountry="IN" international value={phone} onChange={setPhone} placeholder="Enter phone number" />
      </label>

      <div className="formRow">
        <label>Date of Travel *
          <input type="date" name="travelDate" value={form.travelDate} onChange={update} min={new Date(Date.now() + 86400000).toISOString().split("T")[0]} />
        </label>
        <label>Number of People *
          <input type="number" name="people" min="1" value={form.people} onChange={update} />
        </label>
      </div>

      <div className="formRow">
        <label>Hotel Category *
          <select name="hotelCategory" value={form.hotelCategory} onChange={update}>
            <option>Standard</option>
            <option>Deluxe</option>
            <option>Luxury</option>
          </select>
        </label>
        <label>Number of Children
          <input type="number" name="children" min="0" value={form.children} onChange={update} />
        </label>
      </div>

      <button className="button buttonDark submitButton" type="submit" disabled={loading}>
        {loading ? "Sending your enquiry…" : "Send Enquiry →"}
      </button>
      <p className="formFinePrint">By submitting, you agree to be contacted by a Travel Unbounded travel expert about your enquiry.</p>
    </form>
  );
}