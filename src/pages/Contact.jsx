import { useState } from "react";

const EMPTY_FORM = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setSent(false);
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // There is no backend in this project, so the form only confirms the submission.
    setSent(true);
    setForm(EMPTY_FORM);
  };

  return (
    <div>
      <h1>Contact Us</h1>
      <form className="form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" value={form.name} onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn btn--primary">Send message</button>
        {sent && <p className="notice notice--success" role="status">Thank you! Your message was submitted.</p>}
      </form>
    </div>
  );
}
