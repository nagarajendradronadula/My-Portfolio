import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

function ContactForm() {
  const form = useRef();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [toast, setToast] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_vnd2o19",
        "template_vr90enp",
        form.current,
        "WK0Y_E7VqGXtZOFUU"
      )
      .then(
        () => {
          setToast({ type: "success", msg: "Message sent successfully!" });
          setFormData({ name: "", email: "", subject: "", message: "" });
          setTimeout(() => setToast(null), 4000);
        },
        () => {
          setToast({ type: "error", msg: "Failed to send. Please try again." });
          setTimeout(() => setToast(null), 4000);
        }
      );
  };

  return (
    <form ref={form} onSubmit={sendEmail} className="contact-form glass-card">
      <div className="form-group">
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
          required
        />
      </div>
      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
          required
        />
      </div>
      <div className="form-group">
        <label>Subject</label>
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          placeholder="What's this about?"
          required
        />
      </div>
      <div className="form-group">
        <label>Message</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Your message..."
          required
        />
      </div>
      <button className="form-submit" type="submit">
        Send Message →
      </button>
      {toast && (
        <div className={`form-toast ${toast.type}`}>{toast.msg}</div>
      )}
    </form>
  );
}

export default ContactForm;
