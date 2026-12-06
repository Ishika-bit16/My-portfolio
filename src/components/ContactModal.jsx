import { useEffect, useRef, useState } from "react";
import { CONTACT } from "../data/portfolioData";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: ""
};

export default function ContactModal({ isOpen, onClose, onClickSfx, onCoinSfx }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ text: "", success: false });
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    document.body.style.overflow = "hidden";
    nameInputRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    onCoinSfx();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ text: "Please fill in your name, email, and message.", success: false });
      return;
    }

    const formData = new FormData(event.currentTarget);
    formData.append("access_key", "c08b474f-272f-452f-83bf-b2be3a035501");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        setStatus({ text: "Message could not be sent. Please try again.", success: false });
        return;
      }

      setStatus({ text: "MESSAGE SENT! THANKS FOR REACHING OUT! ★", success: true });
      setForm(INITIAL_FORM);
      event.target.reset();
    } catch {
      setStatus({ text: "Message could not be sent. Please try again.", success: false });
    }
  }

  async function handleCopyMessage() {
    onClickSfx();
    if (!form.message.trim()) {
      setStatus({ text: "Write a message first, then copy it!", success: false });
      return;
    }
    const fullText = `To: ${CONTACT.email}\nSubject: ${form.subject || "Portfolio Inquiry"}\nFrom: ${form.name} (${form.email})\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setStatus({ text: "★ MESSAGE COPIED! PASTE INTO GMAIL ANYTIME ★", success: true });
    } catch {
      setStatus({ text: `Copy failed — send directly to ${CONTACT.email}`, success: false });
    }
  }

  return (
    <div
      id="contactModal"
      className="pixel-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contactModalTitle"
    >
      <div className="pixel-modal-backdrop" onClick={onClose} />
      <div className="pixel-box pixel-modal-dialog">
        <div className="modal-header">
          <h3 id="contactModalTitle" className="modal-title">PLAYER 2 // SEND MESSAGE</h3>
          <button
            type="button"
            className="pixel-btn pixel-btn-sm pixel-btn-red"
            aria-label="Close contact form"
            onClick={() => {
              onClickSfx();
              onClose();
            }}
          >
            X
          </button>
        </div>

        <form className="pixel-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="senderName" className="form-label">YOUR NAME *</label>
            <input
              ref={nameInputRef}
              id="senderName"
              name="name"
              type="text"
              className="pixel-input"
              placeholder="e.g. Alex / Recruiter"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="senderEmail" className="form-label">YOUR EMAIL *</label>
            <input
              id="senderEmail"
              name="email"
              type="email"
              className="pixel-input"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="senderSubject" className="form-label">SUBJECT</label>
            <input
              id="senderSubject"
              name="subject"
              type="text"
              className="pixel-input"
              placeholder="Internship / Project / Hello!"
              value={form.subject}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="senderMessage" className="form-label">MESSAGE *</label>
            <textarea
              id="senderMessage"
              name="message"
              rows={4}
              className="pixel-input pixel-textarea"
              placeholder="Write your message for Ishika..."
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          <p className={`form-status${status.success ? " is-success" : ""}`} role="status" aria-live="polite">
            {status.text}
          </p>

          <div className="form-actions">
            <button type="submit" className="pixel-btn pixel-btn-green">SEND EMAIL ►</button>
            <button type="button" className="pixel-btn pixel-btn-yellow" onClick={handleCopyMessage}>
              COPY MESSAGE
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
