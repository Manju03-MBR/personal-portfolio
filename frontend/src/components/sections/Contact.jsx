import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { Mail, MapPin, Github, Linkedin, Send, Loader2 } from "lucide-react";
import { profile } from "@/lib/data";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const EMAILJS_SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

const cards = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}`, testid: "contact-email" },
  { icon: MapPin, label: "Location", value: profile.location, href: null, testid: "contact-location" },
  { icon: Github, label: "GitHub", value: profile.github, href: profile.githubUrl, testid: "contact-github" },
  { icon: Linkedin, label: "LinkedIn", value: profile.linkedin, href: profile.linkedinUrl, testid: "contact-linkedin" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const onChange = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error("Please fill in every field.");
      return;
    }
    setSending(true);
    try {
      // Send the email via EmailJS (primary delivery)
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          reply_to: form.email,
          subject: form.subject,
          message: form.message,
          name: form.name,
          email: form.email,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      // Mirror to MongoDB for record-keeping (non-blocking)
      axios.post(`${API}/contact`, form).catch(() => {});

      toast.success("Message sent — I'll get back soon!");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      const text = err?.text || err?.message || "Could not send. Please try again.";
      toast.error(text);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" data-testid="contact-section" className="py-24 lg:py-32 border-t border-soft surface-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="section-overline mb-3">— 07 / Contact</div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Let's build <span className="italic font-light brand-text">something.</span>
            </h2>
            <p className="mt-4 text-secondary-x leading-relaxed max-w-md">
              Whether it's an internship offer, project collaboration, or just a hello —
              my inbox is always open.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {cards.map((c) => {
                const Icon = c.icon;
                const inner = (
                  <>
                    <Icon size={18} className="brand-text" />
                    <div className="min-w-0">
                      <div className="font-mono-x text-[10px] uppercase tracking-widest text-secondary-x">{c.label}</div>
                      <div className="text-sm font-medium truncate">{c.value}</div>
                    </div>
                  </>
                );
                return c.href ? (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    data-testid={c.testid}
                    className="card-flat p-4 flex items-center gap-3"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={c.label} data-testid={c.testid} className="card-flat p-4 flex items-center gap-3">
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={submit}
            data-testid="contact-form"
            className="lg:col-span-7 card-flat p-7 lg:p-10"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Name" id="contact-name" value={form.name} onChange={onChange("name")} testid="contact-input-name" />
              <Field label="Email" type="email" id="contact-email-input" value={form.email} onChange={onChange("email")} testid="contact-input-email" />
            </div>
            <Field label="Subject" id="contact-subject" value={form.subject} onChange={onChange("subject")} testid="contact-input-subject" className="mt-5" />
            <div className="mt-5">
              <label htmlFor="contact-message" className="font-mono-x text-[10px] uppercase tracking-widest text-secondary-x">Message</label>
              <textarea
                id="contact-message"
                value={form.message}
                onChange={onChange("message")}
                data-testid="contact-input-message"
                rows={6}
                className="mt-2 w-full bg-transparent border-b border-soft py-2 outline-none focus:border-[var(--brand)] transition-colors resize-none"
                placeholder="Tell me about your idea or opportunity…"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              data-testid="contact-submit"
              className="btn-primary mt-8 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {sending ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : <>Send Message <Send size={16} /></>}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, id, value, onChange, type = "text", testid, className = "" }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="font-mono-x text-[10px] uppercase tracking-widest text-secondary-x">{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        data-testid={testid}
        className="mt-2 w-full bg-transparent border-b border-soft py-2 outline-none focus:border-[var(--brand)] transition-colors"
        placeholder={label}
      />
    </div>
  );
}
