
import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        "service_oxyng5k",
        "template_nf7o5ji",
        e.target,
        {
          publicKey: "QSq6Veo43DUVZzZyB",
        }
      );

      setStatus("Message sent successfully!");
      e.target.reset();
    } catch (error) {
      console.error(error);
      setStatus("Failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={{ padding: "60px 20px", textAlign: "center" }}>
      <h2>Contact Us</h2>
      <p>Have a question? Send us a message.</p>

      <form
        onSubmit={sendEmail}
        style={{
          maxWidth: "500px",
          margin: "30px auto",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <input name="name" placeholder="Your Name" required />
        <input name="email" type="email" placeholder="Your Email" required />
        <input name="phone" type="tel" placeholder="Your Phone Number" />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Message"}
        </button>

        {status && <p role="status">{status}</p>}
      </form>
    </section>
  );
}
