import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Twitter,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";

/* ─── animation variants ────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: (i as number) * 0.1,
      ease: "easeOut" as const,
    },
  }),
};
const fadeLeft = {
  hidden: { opacity: 0, x: -32 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.55,
      delay: (i as number) * 0.1,
      ease: "easeOut" as const,
    },
  }),
};
const fadeRight = {
  hidden: { opacity: 0, x: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.55,
      delay: (i as number) * 0.1,
      ease: "easeOut" as const,
    },
  }),
};

/* ─── types ─────────────────────────────────────────────────────── */
interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/* ─── data ─────────────────────────────────────────────────────── */
const faqs = [
  {
    q: "How do I create an event on SristyX?",
    a: "Sign in with Internet Identity, go to your Organizer dashboard, and click 'Create Event'. Fill in the event details, set capacity limits, choose your registration type, and publish. Your event will be live instantly.",
  },
  {
    q: "What is the difference between Open and Approval-based registration?",
    a: "Open registration allows anyone to register immediately. Approval-based registration requires the organizer to review and manually approve each applicant — ideal for competitive events like hackathons where you want to vet participants.",
  },
  {
    q: "How does payment verification work?",
    a: "For paid events, participants submit their UTR transaction ID and a screenshot. Organizers review these in the dashboard and manually verify before approving the registration.",
  },
  {
    q: "Can I update or cancel my registration?",
    a: "Yes. Navigate to your participant dashboard, find the registration you want to manage, and use the available actions. Cancelling an approval-based event registration may require organizer acknowledgement.",
  },
  {
    q: "Is my data secure on SristyX?",
    a: "Absolutely. SristyX is built on the Internet Computer blockchain — a decentralized network replicated across independent node machines worldwide with no central database to hack.",
  },
];

const socials = [
  {
    icon: Twitter,
    label: "Twitter",
    href: "https://twitter.com/sristyx",
    color: "#60a5fa",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/sristyx",
    color: "#e5e7eb",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/company/sristyx",
    color: "#60a5fa",
  },
];

/* ─── FAQ item component ────────────────────────────────────────── */
function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      custom={index * 0.08}
      className="rounded-2xl overflow-hidden"
      style={{
        background: open
          ? "linear-gradient(135deg, rgba(17,26,48,0.98) 0%, rgba(10,18,36,1) 100%)"
          : "linear-gradient(135deg, rgba(13,20,38,0.95) 0%, rgba(10,16,32,0.98) 100%)",
        border: open
          ? "1px solid rgba(34,197,94,0.3)"
          : "1px solid rgba(34,197,94,0.12)",
        transition: "all 0.3s ease",
      }}
      data-ocid={`contact.faq.item.${index + 1}`}
    >
      <button
        type="button"
        className="w-full text-left px-7 py-5 flex items-center justify-between gap-4 transition-smooth"
        style={{ background: "transparent" }}
        onClick={() => setOpen((p) => !p)}
        aria-expanded={open}
        data-ocid={`contact.faq.toggle.${index + 1}`}
      >
        <span
          className="font-semibold text-sm md:text-base"
          style={{ color: open ? "#e5e7eb" : "#d1d5db" }}
        >
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0"
          style={{ color: "#22c55e" }}
        >
          <ChevronDown size={20} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p
              className="px-7 pb-6 text-sm leading-relaxed"
              style={{ color: "#9ca3af" }}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── main component ────────────────────────────────────────────── */
export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = async (_data: ContactFormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
    reset();
  };

  return (
    <main
      data-ocid="contact.page"
      className="min-h-screen"
      style={{ background: "#080d1a" }}
    >
      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section className="relative py-32 overflow-hidden dot-grid">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[450px] rounded-full"
            style={{
              background:
                "radial-gradient(ellipse, rgba(34,197,94,0.1) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-8"
            style={{
              background: "rgba(34,197,94,0.1)",
              color: "#4ade80",
              border: "1px solid rgba(34,197,94,0.25)",
            }}
          >
            <MessageSquare size={13} />
            We&apos;re here to help
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="text-6xl md:text-8xl font-display font-bold mb-6 leading-none tracking-tight"
            style={{ color: "#e5e7eb" }}
          >
            Get in <span className="gradient-text">Touch</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="text-xl max-w-xl mx-auto"
            style={{ color: "#9ca3af" }}
          >
            Have a question, partnership inquiry, or feedback? We&apos;d love to
            hear from you.
          </motion.p>
        </div>
      </section>

      {/* ── Form + Info ────────────────────────────────────────────── */}
      <section className="section-alt py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form — left 3 cols */}
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              className="lg:col-span-3"
              data-ocid="contact.form"
            >
              <div
                className="rounded-3xl p-10 h-full"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(17,26,48,0.97) 0%, rgba(13,20,38,0.99) 100%)",
                  border: "1px solid rgba(34,197,94,0.18)",
                  boxShadow:
                    "0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
                }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{
                      background: "rgba(34,197,94,0.12)",
                      border: "1px solid rgba(34,197,94,0.2)",
                    }}
                  >
                    <Send size={16} style={{ color: "#22c55e" }} />
                  </div>
                  <h2
                    className="text-2xl font-display font-bold"
                    style={{ color: "#e5e7eb" }}
                  >
                    Send us a message
                  </h2>
                </div>
                <p className="text-sm mb-8 pl-12" style={{ color: "#6b7280" }}>
                  We reply within 24 hours, usually much sooner.
                </p>

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="flex flex-col items-center justify-center py-20 text-center"
                      data-ocid="contact.success_state"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 200,
                          delay: 0.1,
                        }}
                        className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                        style={{
                          background: "rgba(34,197,94,0.15)",
                          border: "2px solid rgba(34,197,94,0.4)",
                          boxShadow: "0 0 40px rgba(34,197,94,0.2)",
                        }}
                      >
                        <CheckCircle2 size={36} style={{ color: "#22c55e" }} />
                      </motion.div>
                      <h3
                        className="text-2xl font-bold mb-3"
                        style={{ color: "#e5e7eb" }}
                      >
                        Message sent!
                      </h3>
                      <p
                        className="text-sm max-w-xs mb-8"
                        style={{ color: "#9ca3af" }}
                      >
                        Thanks for reaching out. Our team will get back to you
                        within 24 hours.
                      </p>
                      <Button
                        variant="outline"
                        className="rounded-xl"
                        style={{
                          borderColor: "rgba(34,197,94,0.4)",
                          color: "#22c55e",
                        }}
                        onClick={() => setSubmitted(false)}
                        data-ocid="contact.send_another_button"
                      >
                        Send another message
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit(onSubmit)}
                      className="space-y-5"
                    >
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <Label
                            htmlFor="contact-name"
                            className="text-sm font-medium"
                            style={{ color: "#d1d5db" }}
                          >
                            Full Name{" "}
                            <span style={{ color: "#f87171" }}>*</span>
                          </Label>
                          <Input
                            id="contact-name"
                            placeholder="Alex Johnson"
                            className="rounded-xl h-12 text-sm focus:ring-1"
                            style={{
                              background: "rgba(8,13,26,0.8)",
                              border: "1px solid rgba(34,197,94,0.2)",
                              color: "#e5e7eb",
                            }}
                            data-ocid="contact.name_input"
                            {...register("name", {
                              required: "Name is required",
                            })}
                          />
                          {errors.name && (
                            <p
                              className="text-xs"
                              style={{ color: "#f87171" }}
                              data-ocid="contact.name_input.field_error"
                            >
                              {errors.name.message}
                            </p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <Label
                            htmlFor="contact-email"
                            className="text-sm font-medium"
                            style={{ color: "#d1d5db" }}
                          >
                            Email Address{" "}
                            <span style={{ color: "#f87171" }}>*</span>
                          </Label>
                          <Input
                            id="contact-email"
                            type="email"
                            placeholder="alex@example.com"
                            className="rounded-xl h-12 text-sm"
                            style={{
                              background: "rgba(8,13,26,0.8)",
                              border: "1px solid rgba(34,197,94,0.2)",
                              color: "#e5e7eb",
                            }}
                            data-ocid="contact.email_input"
                            {...register("email", {
                              required: "Email is required",
                              pattern: {
                                value: /^\S+@\S+\.\S+$/,
                                message: "Enter a valid email",
                              },
                            })}
                          />
                          {errors.email && (
                            <p
                              className="text-xs"
                              style={{ color: "#f87171" }}
                              data-ocid="contact.email_input.field_error"
                            >
                              {errors.email.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="contact-subject"
                          className="text-sm font-medium"
                          style={{ color: "#d1d5db" }}
                        >
                          Subject <span style={{ color: "#f87171" }}>*</span>
                        </Label>
                        <Input
                          id="contact-subject"
                          placeholder="Partnership, bug report, general question…"
                          className="rounded-xl h-12 text-sm"
                          style={{
                            background: "rgba(8,13,26,0.8)",
                            border: "1px solid rgba(34,197,94,0.2)",
                            color: "#e5e7eb",
                          }}
                          data-ocid="contact.subject_input"
                          {...register("subject", {
                            required: "Subject is required",
                          })}
                        />
                        {errors.subject && (
                          <p
                            className="text-xs"
                            style={{ color: "#f87171" }}
                            data-ocid="contact.subject_input.field_error"
                          >
                            {errors.subject.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="contact-message"
                          className="text-sm font-medium"
                          style={{ color: "#d1d5db" }}
                        >
                          Message <span style={{ color: "#f87171" }}>*</span>
                        </Label>
                        <Textarea
                          id="contact-message"
                          placeholder="Tell us how we can help you…"
                          rows={5}
                          className="rounded-xl text-sm resize-none"
                          style={{
                            background: "rgba(8,13,26,0.8)",
                            border: "1px solid rgba(34,197,94,0.2)",
                            color: "#e5e7eb",
                          }}
                          data-ocid="contact.message_textarea"
                          {...register("message", {
                            required: "Message is required",
                            minLength: {
                              value: 10,
                              message: "Message must be at least 10 characters",
                            },
                          })}
                        />
                        {errors.message && (
                          <p
                            className="text-xs"
                            style={{ color: "#f87171" }}
                            data-ocid="contact.message_textarea.field_error"
                          >
                            {errors.message.message}
                          </p>
                        )}
                      </div>

                      <Button
                        type="submit"
                        disabled={loading}
                        className="w-full h-13 rounded-xl font-bold text-sm btn-primary"
                        data-ocid="contact.submit_button"
                      >
                        {loading ? (
                          <span className="flex items-center gap-2">
                            <span
                              className="w-4 h-4 border-2 rounded-full animate-spin"
                              style={{
                                borderColor: "rgba(7,26,16,0.3)",
                                borderTopColor: "#071a10",
                              }}
                            />
                            Sending…
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Send size={16} />
                            Send Message
                          </span>
                        )}
                      </Button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Info cards — right 2 cols */}
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.1}
              className="lg:col-span-2 flex flex-col gap-5"
            >
              {/* Email */}
              <div
                className="rounded-2xl p-6 flex gap-4 items-start"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(17,26,48,0.97) 0%, rgba(13,20,38,0.99) 100%)",
                  border: "1px solid rgba(34,197,94,0.18)",
                }}
                data-ocid="contact.email_info"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: "rgba(34,197,94,0.12)",
                    border: "1px solid rgba(34,197,94,0.2)",
                  }}
                >
                  <Mail size={20} style={{ color: "#22c55e" }} />
                </div>
                <div>
                  <p
                    className="font-semibold text-sm mb-1"
                    style={{ color: "#e5e7eb" }}
                  >
                    Email Us
                  </p>
                  <a
                    href="mailto:hello@sristyx.io"
                    className="text-sm transition-colors"
                    style={{ color: "#22c55e" }}
                  >
                    hello@sristyx.io
                  </a>
                  <p className="text-xs mt-1" style={{ color: "#6b7280" }}>
                    We reply within 24 hours
                  </p>
                </div>
              </div>

              {/* GitHub */}
              <div
                className="rounded-2xl p-6 flex gap-4 items-start"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(17,26,48,0.97) 0%, rgba(13,20,38,0.99) 100%)",
                  border: "1px solid rgba(34,197,94,0.18)",
                }}
                data-ocid="contact.github_info"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: "rgba(229,231,235,0.08)",
                    border: "1px solid rgba(229,231,235,0.15)",
                  }}
                >
                  <Github size={20} style={{ color: "#e5e7eb" }} />
                </div>
                <div>
                  <p
                    className="font-semibold text-sm mb-1"
                    style={{ color: "#e5e7eb" }}
                  >
                    GitHub
                  </p>
                  <a
                    href="https://github.com/sristyx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm transition-colors"
                    style={{ color: "#9ca3af" }}
                  >
                    github.com/sristyx
                  </a>
                  <p className="text-xs mt-1" style={{ color: "#6b7280" }}>
                    Open source components
                  </p>
                </div>
              </div>

              {/* Location */}
              <div
                className="rounded-2xl p-6 flex gap-4 items-start"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(17,26,48,0.97) 0%, rgba(13,20,38,0.99) 100%)",
                  border: "1px solid rgba(34,197,94,0.18)",
                }}
                data-ocid="contact.location_info"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: "rgba(34,197,94,0.12)",
                    border: "1px solid rgba(34,197,94,0.2)",
                  }}
                >
                  <MapPin size={20} style={{ color: "#22c55e" }} />
                </div>
                <div>
                  <p
                    className="font-semibold text-sm mb-1"
                    style={{ color: "#e5e7eb" }}
                  >
                    Location
                  </p>
                  <p className="text-sm" style={{ color: "#9ca3af" }}>
                    Bengaluru, Karnataka
                  </p>
                  <p className="text-xs mt-1" style={{ color: "#6b7280" }}>
                    India 🇮🇳
                  </p>
                </div>
              </div>

              {/* Response time */}
              <div
                className="rounded-2xl p-6 flex gap-4 items-start"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(17,26,48,0.97) 0%, rgba(13,20,38,0.99) 100%)",
                  border: "1px solid rgba(34,197,94,0.18)",
                }}
                data-ocid="contact.response_time_info"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: "rgba(251,191,36,0.1)",
                    border: "1px solid rgba(251,191,36,0.25)",
                  }}
                >
                  <Clock size={20} style={{ color: "#fbbf24" }} />
                </div>
                <div>
                  <p
                    className="font-semibold text-sm mb-1"
                    style={{ color: "#e5e7eb" }}
                  >
                    Response Time
                  </p>
                  <p className="text-sm" style={{ color: "#fbbf24" }}>
                    Typically under 4 hours
                  </p>
                  <p className="text-xs mt-1" style={{ color: "#6b7280" }}>
                    Mon–Fri, 9am–7pm IST
                  </p>
                </div>
              </div>

              {/* Socials */}
              <div
                className="rounded-2xl p-6"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(17,26,48,0.97) 0%, rgba(13,20,38,0.99) 100%)",
                  border: "1px solid rgba(34,197,94,0.18)",
                }}
                data-ocid="contact.social_links"
              >
                <p
                  className="font-semibold text-sm mb-4"
                  style={{ color: "#e5e7eb" }}
                >
                  Follow Us
                </p>
                <div className="flex gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="w-11 h-11 rounded-xl flex items-center justify-center transition-smooth hover:scale-110"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: s.color,
                      }}
                      data-ocid={`contact.social.${s.label.toLowerCase()}_link`}
                    >
                      <s.icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────── */}
      <section className="py-28" style={{ background: "#080d1a" }}>
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p
              className="text-xs font-bold uppercase tracking-[0.2em] mb-3"
              style={{ color: "#22c55e" }}
            >
              FAQ
            </p>
            <h2
              className="text-4xl md:text-5xl font-display font-bold mb-4"
              style={{ color: "#e5e7eb" }}
            >
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p style={{ color: "#9ca3af" }}>
              Quick answers to the most common questions about SristyX.
            </p>
          </motion.div>

          <div className="space-y-3" data-ocid="contact.faq.list">
            {faqs.map((faq, i) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA / Partnership callout ───────────────────────── */}
      <section className="section-alt py-20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-3xl p-10 text-center"
            style={{
              background:
                "linear-gradient(135deg, rgba(34,197,94,0.06) 0%, rgba(10,18,36,1) 60%)",
              border: "1px solid rgba(34,197,94,0.2)",
            }}
          >
            <p className="text-4xl mb-3">🤝</p>
            <h3
              className="text-2xl font-display font-bold mb-3"
              style={{ color: "#e5e7eb" }}
            >
              Building something with SristyX?
            </h3>
            <p
              className="text-sm leading-relaxed max-w-md mx-auto mb-6"
              style={{ color: "#9ca3af" }}
            >
              We&apos;d love to feature your event or explore partnerships.
              Reach out with the form above and mention
              &ldquo;Partnership&rdquo; in the subject.
            </p>
            <div className="flex justify-center gap-3 flex-wrap">
              {[
                "🚀 Event Partnerships",
                "💡 Feature Requests",
                "🐛 Bug Reports",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 rounded-full text-sm font-medium"
                  style={{
                    background: "rgba(34,197,94,0.08)",
                    color: "#4ade80",
                    border: "1px solid rgba(34,197,94,0.2)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
