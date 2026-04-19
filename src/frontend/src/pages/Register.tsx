import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  AtSign,
  Calendar,
  CheckCircle2,
  CreditCard,
  Github,
  Info,
  Link as LinkIcon,
  Linkedin,
  Loader2,
  Phone,
  Sparkles,
  Upload,
  User,
  Users,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import StatusBadge from "../components/StatusBadge";
import { useEvent } from "../hooks/useEvents";
import { useRegisterForEvent } from "../hooks/useRegistrations";
import { RegistrationType } from "../types";

interface FormData {
  name: string;
  email: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  skills: string;
  bio: string;
  utrId: string;
  screenshotUrl: string;
  confirmed: boolean;
}

const empty: FormData = {
  name: "",
  email: "",
  phone: "",
  githubUrl: "",
  linkedinUrl: "",
  portfolioUrl: "",
  skills: "",
  bio: "",
  utrId: "",
  screenshotUrl: "",
  confirmed: false,
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const STEPS = [
  {
    id: 1,
    label: "Personal Info",
    sublabel: "Your identity",
    icon: User,
    color: "#22c55e",
  },
  {
    id: 2,
    label: "Portfolio",
    sublabel: "Your work",
    icon: Github,
    color: "#4ade80",
  },
  {
    id: 3,
    label: "Payment",
    sublabel: "Confirm & pay",
    icon: CreditCard,
    color: "#86efac",
  },
];

const UTR_REGEX = /^[A-Za-z0-9]{12}$/;

export default function Register() {
  const { eventId } = useParams({ from: "/events/$eventId/register" });
  const navigate = useNavigate();
  const eventIdBig = BigInt(eventId);

  const { data: event, isLoading: eventLoading } = useEvent(eventIdBig);
  const { mutateAsync: registerFn, isPending } = useRegisterForEvent();

  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [form, setForm] = useState<FormData>(empty);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const update = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setForm((p) => ({ ...p, [field]: value }));
    setErrors((p) => ({ ...p, [field]: "" }));
  };

  const validateStep = (): boolean => {
    const errs: FormErrors = {};
    if (step === 1) {
      if (!form.name.trim()) errs.name = "Full name is required";
      if (!form.email.trim()) errs.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(form.email))
        errs.email = "Enter a valid email address";
    } else if (step === 2) {
      if (!form.bio.trim()) errs.bio = "Bio is required";
    } else if (step === 3) {
      if (!form.utrId.trim()) errs.utrId = "UTR ID is required";
      else if (!UTR_REGEX.test(form.utrId.trim()))
        errs.utrId = "UTR ID must be exactly 12 alphanumeric characters";
      if (!form.confirmed)
        errs.confirmed = "Please confirm the payment details";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const next = () => {
    if (!validateStep()) return;
    setDirection(1);
    setStep((s) => s + 1);
  };

  const back = () => {
    setDirection(-1);
    setStep((s) => s - 1);
  };

  const submit = async () => {
    if (!validateStep()) return;
    setSubmitError("");
    try {
      await registerFn({
        eventId: eventIdBig,
        name: form.name,
        email: form.email,
        githubUrl: form.githubUrl,
        skills: form.skills,
        bio: form.bio,
        utrId: form.utrId,
        screenshotUrl: form.screenshotUrl,
      });
      setSuccess(true);
    } catch {
      setSubmitError(
        "Registration failed. You may have already registered for this event.",
      );
    }
  };

  if (eventLoading) {
    return (
      <div
        className="flex items-center justify-center min-h-[70vh]"
        data-ocid="register.loading_state"
      >
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-[#22c55e]/10 border border-[#22c55e]/20 flex items-center justify-center">
              <Loader2 className="w-7 h-7 text-[#22c55e] animate-spin" />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#22c55e]/30 animate-ping" />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-[#e5e7eb]">
              Loading event details
            </p>
            <p className="text-xs text-[#6b7280] mt-1">Please wait a moment…</p>
          </div>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div
        className="max-w-7xl mx-auto px-6 py-20 text-center"
        data-ocid="register.error_state"
      >
        <div
          className="rounded-2xl p-10 max-w-md mx-auto"
          style={{
            background:
              "linear-gradient(135deg, rgba(17,26,48,0.95) 0%, rgba(13,20,38,0.98) 100%)",
            border: "1px solid rgba(34,197,94,0.15)",
          }}
        >
          <Info className="w-10 h-10 text-[#6b7280] mx-auto mb-4" />
          <p className="text-[#9ca3af] font-medium">Event not found.</p>
          <button
            type="button"
            onClick={() => navigate({ to: "/events" })}
            className="mt-6 px-5 py-2.5 rounded-xl border border-[#374151] text-[#e5e7eb] text-sm hover:border-[#22c55e]/50 transition-all"
          >
            Browse Events
          </button>
        </div>
      </div>
    );
  }

  const isApprovalBased =
    event.registrationType === RegistrationType.ApprovalBased;
  const successStatus = isApprovalBased ? "Pending" : "Approved";
  const seatsPercent = event.isFull
    ? 100
    : Math.round(
        ((Number(event.capacity) - event.seatsLeft) / Number(event.capacity)) *
          100,
      );

  /* ─── SUCCESS STATE ─── */
  if (success) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center px-6 py-16 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
            style={{
              background:
                "radial-gradient(circle, #22c55e 0%, transparent 70%)",
            }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-md w-full"
          data-ocid="register.success_state"
        >
          <div
            className="rounded-3xl p-8 text-center overflow-hidden relative"
            style={{
              background:
                "linear-gradient(135deg, rgba(17,26,48,0.98) 0%, rgba(10,16,32,1) 100%)",
              border: "1px solid rgba(34,197,94,0.3)",
              boxShadow:
                "0 32px 80px rgba(0,0,0,0.6), 0 0 64px rgba(34,197,94,0.08)",
            }}
          >
            {/* Top accent bar */}
            <div
              className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
              style={{
                background:
                  "linear-gradient(90deg, #22c55e 0%, #4ade80 50%, #86efac 100%)",
              }}
            />

            {/* Animated checkmark */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: 0.2,
                type: "spring",
                stiffness: 180,
                damping: 14,
              }}
              className="w-24 h-24 rounded-3xl mx-auto mb-6 flex items-center justify-center relative mt-4"
              style={{
                background: "rgba(34,197,94,0.12)",
                border: "1px solid rgba(34,197,94,0.3)",
              }}
            >
              <CheckCircle2 className="w-12 h-12 text-[#22c55e]" />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute -top-2 -right-2"
              >
                <Sparkles className="w-5 h-5 text-[#4ade80]" />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold font-display gradient-text mb-2">
                You're registered!
              </h2>
              <p className="text-[#6b7280] text-sm mb-6 leading-relaxed">
                Your registration has been successfully submitted.
              </p>

              {/* Event summary card */}
              <div
                className="rounded-2xl p-4 text-left mb-5"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <p className="text-[10px] text-[#4b5563] uppercase tracking-wider font-semibold mb-3">
                  Registration Details
                </p>
                <p className="text-base font-bold text-[#e5e7eb] mb-1">
                  {event.title}
                </p>
                {event.date && (
                  <div className="flex items-center gap-1.5 text-xs text-[#6b7280] mb-3">
                    <Calendar className="w-3.5 h-3.5" />
                    {event.date}
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#6b7280]">Status</span>
                  <StatusBadge status={successStatus} />
                </div>
              </div>

              {isApprovalBased ? (
                <p className="text-xs text-[#6b7280] mb-7 leading-relaxed">
                  Your registration is{" "}
                  <span className="text-[#fbbf24] font-semibold">
                    pending review
                  </span>
                  . The organizer will approve or reject it shortly.
                </p>
              ) : (
                <p className="text-xs text-[#6b7280] mb-7 leading-relaxed">
                  You're{" "}
                  <span className="text-[#4ade80] font-semibold">
                    confirmed
                  </span>
                  ! Check your email for confirmation details.
                </p>
              )}

              <motion.button
                type="button"
                onClick={() => navigate({ to: "/events" })}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-ocid="register.back_to_events_button"
                className="w-full px-6 py-3.5 rounded-xl font-bold text-sm btn-primary"
              >
                Explore More Events
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    );
  }

  const slideVariants = {
    enter: (d: number) => ({
      opacity: 0,
      x: d > 0 ? 48 : -48,
      filter: "blur(4px)",
    }),
    center: { opacity: 1, x: 0, filter: "blur(0px)" },
    exit: (d: number) => ({
      opacity: 0,
      x: d > 0 ? -48 : 48,
      filter: "blur(4px)",
    }),
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ background: "#080d1a" }}
    >
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full opacity-5"
          style={{
            background: "radial-gradient(circle, #22c55e 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full opacity-4"
          style={{
            background: "radial-gradient(circle, #3b82f6 0%, transparent 70%)",
          }}
        />
        <div className="dot-grid absolute inset-0 opacity-30" />
      </div>

      {/* Page header */}
      <div
        className="relative section-alt border-b"
        style={{ borderBottomColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-8">
          <button
            type="button"
            onClick={() => navigate({ to: "/events" })}
            data-ocid="register.back_button"
            className="inline-flex items-center gap-2 text-sm text-[#6b7280] hover:text-[#22c55e] mb-6 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Back to Events
          </button>

          {/* Event summary strip */}
          <div
            className="rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4"
            style={{
              background:
                "linear-gradient(135deg, rgba(17,26,48,0.8) 0%, rgba(10,16,32,0.9) 100%)",
              border: "1px solid rgba(34,197,94,0.2)",
            }}
          >
            {/* Category badge + title */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    isApprovalBased ? "badge-approval" : "badge-open"
                  }`}
                >
                  <Zap className="w-3 h-3" />
                  {isApprovalBased ? "Approval Required" : "Open Registration"}
                </span>
                {event.isFull && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold badge-rejected">
                    Sold Out
                  </span>
                )}
              </div>
              <h1 className="text-xl sm:text-2xl font-bold font-display text-[#e5e7eb] leading-tight">
                Register for{" "}
                <span className="gradient-text">{event.title}</span>
              </h1>
            </div>

            {/* Event meta */}
            <div className="flex flex-wrap sm:flex-col items-start gap-3 sm:gap-2 sm:text-right flex-shrink-0">
              {event.date && (
                <div className="flex items-center gap-1.5 text-sm text-[#9ca3af]">
                  <Calendar className="w-4 h-4 text-[#22c55e]" />
                  <span>{event.date}</span>
                </div>
              )}
              <div className="flex items-center gap-1.5 text-sm text-[#9ca3af]">
                <Users className="w-4 h-4 text-[#22c55e]" />
                <span>
                  {event.seatsLeft} / {Number(event.capacity)} seats left
                </span>
              </div>
              {/* Capacity bar */}
              <div className="w-full sm:w-40">
                <div className="h-1.5 rounded-full bg-[#1f2937] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${seatsPercent}%` }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                    className="h-full rounded-full"
                    style={{
                      background:
                        seatsPercent > 80
                          ? "linear-gradient(90deg, #f87171, #ef4444)"
                          : seatsPercent > 50
                            ? "linear-gradient(90deg, #fbbf24, #f59e0b)"
                            : "linear-gradient(90deg, #22c55e, #4ade80)",
                    }}
                  />
                </div>
                <p className="text-[10px] text-[#4b5563] mt-1 text-right">
                  {seatsPercent}% filled
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="relative max-w-2xl mx-auto px-6 py-10">
        {/* Step Indicator */}
        <div className="mb-10" data-ocid="register.steps_panel">
          <div className="flex items-center">
            {STEPS.map((s, idx) => {
              const isActive = step === s.id;
              const isDone = step > s.id;
              const Icon = s.icon;
              return (
                <div
                  key={s.id}
                  className="flex items-center flex-1 last:flex-none"
                >
                  <div className="flex items-center gap-3">
                    {/* Circle */}
                    <motion.div
                      animate={{
                        scale: isActive ? 1.05 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="relative flex-shrink-0"
                    >
                      <motion.div
                        animate={{
                          background: isDone
                            ? "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)"
                            : isActive
                              ? "rgba(34,197,94,0.15)"
                              : "rgba(15,23,42,0.8)",
                          borderColor:
                            isDone || isActive
                              ? "#22c55e"
                              : "rgba(55,65,81,0.8)",
                        }}
                        transition={{ duration: 0.3 }}
                        className="w-11 h-11 rounded-2xl border-2 flex items-center justify-center"
                        style={{
                          boxShadow: isActive
                            ? "0 0 16px rgba(34,197,94,0.3)"
                            : "none",
                        }}
                      >
                        {isDone ? (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 20,
                            }}
                          >
                            <CheckCircle2 className="w-5 h-5 text-white" />
                          </motion.div>
                        ) : (
                          <Icon
                            className="w-4.5 h-4.5"
                            style={{ color: isActive ? "#22c55e" : "#4b5563" }}
                          />
                        )}
                      </motion.div>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="absolute -inset-1 rounded-2xl border border-[#22c55e]/30 pointer-events-none"
                        />
                      )}
                    </motion.div>

                    {/* Label */}
                    <div className="hidden sm:block">
                      <motion.p
                        animate={{
                          color: isActive
                            ? "#22c55e"
                            : isDone
                              ? "#4ade80"
                              : "#4b5563",
                        }}
                        className="text-xs font-bold tracking-wide uppercase"
                      >
                        {s.label}
                      </motion.p>
                      <p className="text-[10px] text-[#374151]">{s.sublabel}</p>
                    </div>
                  </div>

                  {/* Connector line */}
                  {idx < STEPS.length - 1 && (
                    <div className="flex-1 mx-3 sm:mx-4 h-px relative">
                      <div className="absolute inset-0 bg-[#1f2937]" />
                      <motion.div
                        className="absolute inset-y-0 left-0 rounded-full"
                        animate={{ width: step > s.id ? "100%" : "0%" }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        style={{
                          background:
                            "linear-gradient(90deg, #22c55e, #4ade80)",
                        }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile step label */}
          <motion.p
            key={step}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="sm:hidden text-center text-sm font-semibold text-[#22c55e] mt-4"
          >
            Step {step} of {STEPS.length} — {STEPS[step - 1].label}
          </motion.p>
        </div>

        {/* Form card */}
        <div className="relative">
          {/* Glow effect behind card */}
          <div
            className="absolute -inset-1 rounded-3xl opacity-20 blur-xl pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse, rgba(34,197,94,0.4) 0%, transparent 70%)",
            }}
          />

          <div className="relative overflow-hidden rounded-3xl">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={step}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  background:
                    "linear-gradient(160deg, rgba(15,26,50,0.98) 0%, rgba(10,16,34,1) 100%)",
                  border: "1px solid rgba(34,197,94,0.2)",
                  boxShadow:
                    "0 24px 64px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
                }}
              >
                {/* Top color bar */}
                <div
                  className="h-1 w-full rounded-t-3xl"
                  style={{
                    background: `linear-gradient(90deg, #22c55e ${((step - 1) / 3) * 100}%, rgba(34,197,94,0.2) 100%)`,
                  }}
                />

                <div className="p-8 sm:p-10">
                  {step === 1 && (
                    <Step1 form={form} errors={errors} update={update} />
                  )}
                  {step === 2 && (
                    <Step2 form={form} errors={errors} update={update} />
                  )}
                  {step === 3 && (
                    <Step3
                      form={form}
                      errors={errors}
                      update={update}
                      isApprovalBased={isApprovalBased}
                    />
                  )}

                  {/* Submit error */}
                  <AnimatePresence>
                    {submitError && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-5 rounded-xl px-4 py-3 text-sm text-[#f87171]"
                        style={{
                          background: "rgba(248,113,113,0.08)",
                          border: "1px solid rgba(248,113,113,0.25)",
                        }}
                        data-ocid="register.error_state"
                      >
                        <div className="flex items-center gap-2">
                          <Info className="w-4 h-4 flex-shrink-0" />
                          {submitError}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Navigation */}
                  <div
                    className="flex items-center justify-between mt-8 pt-6"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    <motion.button
                      type="button"
                      onClick={back}
                      disabled={step === 1}
                      whileHover={{ scale: step === 1 ? 1 : 1.02 }}
                      whileTap={{ scale: step === 1 ? 1 : 0.98 }}
                      data-ocid="register.prev_button"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                      style={{
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: step === 1 ? "#4b5563" : "#9ca3af",
                        background: "transparent",
                      }}
                      onMouseEnter={(e) => {
                        if (step !== 1) {
                          (
                            e.currentTarget as HTMLButtonElement
                          ).style.borderColor = "rgba(255,255,255,0.2)";
                          (e.currentTarget as HTMLButtonElement).style.color =
                            "#e5e7eb";
                        }
                      }}
                      onMouseLeave={(e) => {
                        (
                          e.currentTarget as HTMLButtonElement
                        ).style.borderColor = "rgba(255,255,255,0.1)";
                        (e.currentTarget as HTMLButtonElement).style.color =
                          step === 1 ? "#4b5563" : "#9ca3af";
                      }}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Previous
                    </motion.button>

                    {step < 3 ? (
                      <motion.button
                        type="button"
                        onClick={next}
                        whileHover={{ scale: 1.02, y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        data-ocid="register.next_button"
                        className="inline-flex items-center gap-2 px-7 py-2.5 rounded-xl text-sm font-bold btn-primary"
                      >
                        Continue
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    ) : (
                      <motion.button
                        type="button"
                        onClick={submit}
                        disabled={isPending}
                        whileHover={{
                          scale: isPending ? 1 : 1.02,
                          y: isPending ? 0 : -1,
                        }}
                        whileTap={{ scale: isPending ? 1 : 0.98 }}
                        data-ocid="register.submit_button"
                        className="inline-flex items-center gap-2 px-7 py-2.5 rounded-xl text-sm font-bold disabled:opacity-60 disabled:cursor-not-allowed btn-primary"
                      >
                        {isPending ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Submitting…
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            Submit Registration
                          </>
                        )}
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Progress footnote */}
        <div className="flex items-center justify-center gap-3 mt-6">
          {STEPS.map((s) => (
            <div
              key={s.id}
              className="h-1 rounded-full transition-all duration-500"
              style={{
                width: step === s.id ? "2.5rem" : "0.5rem",
                background:
                  step > s.id
                    ? "rgba(34,197,94,0.5)"
                    : step === s.id
                      ? "#22c55e"
                      : "rgba(55,65,81,0.6)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Step sub-components ─────────────────────────────────────────────── */

interface StepProps {
  form: FormData;
  errors: FormErrors;
  update: <K extends keyof FormData>(field: K, value: FormData[K]) => void;
}

function StepHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-7">
      <h2 className="text-xl font-bold font-display text-[#e5e7eb]">{title}</h2>
      <p className="text-sm text-[#6b7280] mt-1">{subtitle}</p>
    </div>
  );
}

function Step1({ form, errors, update }: StepProps) {
  return (
    <div className="space-y-5">
      <StepHeader
        title="Personal Information"
        subtitle="Tell us a little about yourself"
      />

      <Field label="Full Name" fieldId="reg-name" error={errors.name} required>
        <PremiumInput
          id="reg-name"
          type="text"
          placeholder="Jane Smith"
          value={form.name}
          icon={<User className="w-4 h-4" />}
          hasError={!!errors.name}
          onChange={(v) => update("name", v)}
          dataOcid="register.name_input"
        />
      </Field>

      <Field
        label="Email Address"
        fieldId="reg-email"
        error={errors.email}
        required
      >
        <PremiumInput
          id="reg-email"
          type="email"
          placeholder="jane@example.com"
          value={form.email}
          icon={<AtSign className="w-4 h-4" />}
          hasError={!!errors.email}
          onChange={(v) => update("email", v)}
          dataOcid="register.email_input"
        />
      </Field>

      <Field
        label="Phone Number"
        fieldId="reg-phone"
        error={errors.phone}
        hint="Optional"
      >
        <PremiumInput
          id="reg-phone"
          type="tel"
          placeholder="+91 98765 43210"
          value={form.phone}
          icon={<Phone className="w-4 h-4" />}
          hasError={false}
          onChange={(v) => update("phone", v)}
          dataOcid="register.phone_input"
        />
      </Field>
    </div>
  );
}

function Step2({ form, errors, update }: StepProps) {
  return (
    <div className="space-y-5">
      <StepHeader
        title="Portfolio & Skills"
        subtitle="Share your work and background"
      />

      <Field
        label="GitHub URL"
        fieldId="reg-github"
        error={errors.githubUrl}
        hint="Optional"
      >
        <PremiumInput
          id="reg-github"
          type="url"
          placeholder="https://github.com/yourusername"
          value={form.githubUrl}
          icon={<Github className="w-4 h-4" />}
          hasError={!!errors.githubUrl}
          onChange={(v) => update("githubUrl", v)}
          dataOcid="register.github_input"
        />
      </Field>

      <Field label="LinkedIn URL" fieldId="reg-linkedin" hint="Optional">
        <PremiumInput
          id="reg-linkedin"
          type="url"
          placeholder="https://linkedin.com/in/yourprofile"
          value={form.linkedinUrl}
          icon={<Linkedin className="w-4 h-4" />}
          hasError={false}
          onChange={(v) => update("linkedinUrl", v)}
          dataOcid="register.linkedin_input"
        />
      </Field>

      <Field label="Portfolio URL" fieldId="reg-portfolio" hint="Optional">
        <PremiumInput
          id="reg-portfolio"
          type="url"
          placeholder="https://yourportfolio.com"
          value={form.portfolioUrl}
          icon={<LinkIcon className="w-4 h-4" />}
          hasError={false}
          onChange={(v) => update("portfolioUrl", v)}
          dataOcid="register.portfolio_input"
        />
      </Field>

      <Field
        label="Skills"
        fieldId="reg-skills"
        error={errors.skills}
        hint="Comma-separated"
      >
        <textarea
          id="reg-skills"
          placeholder="React, TypeScript, Python, Machine Learning…"
          value={form.skills}
          onChange={(e) => update("skills", e.target.value)}
          data-ocid="register.skills_textarea"
          rows={2}
          className={textareaClass(!!errors.skills)}
        />
        {/* Skill tags preview */}
        {form.skills && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {form.skills
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
              .slice(0, 8)
              .map((skill) => (
                <span
                  key={skill}
                  className="inline-flex px-2 py-0.5 rounded-md text-xs font-medium"
                  style={{
                    background: "rgba(34,197,94,0.1)",
                    color: "#4ade80",
                    border: "1px solid rgba(34,197,94,0.25)",
                  }}
                >
                  {skill}
                </span>
              ))}
          </div>
        )}
      </Field>

      <Field label="Short Bio" fieldId="reg-bio" error={errors.bio} required>
        <textarea
          id="reg-bio"
          placeholder="Tell us about yourself, your background, and why you want to attend this event…"
          value={form.bio}
          onChange={(e) => update("bio", e.target.value)}
          data-ocid="register.bio_textarea"
          rows={4}
          className={textareaClass(!!errors.bio)}
        />
        <p className="text-right text-[10px] text-[#4b5563] mt-1">
          {form.bio.length} characters
        </p>
      </Field>
    </div>
  );
}

interface Step3Props extends StepProps {
  isApprovalBased: boolean;
}

function Step3({ form, errors, update, isApprovalBased }: Step3Props) {
  return (
    <div className="space-y-5">
      <StepHeader
        title="Payment Details"
        subtitle="Complete your payment and provide the transaction reference"
      />

      {/* Payment info card */}
      <div
        className="rounded-2xl p-5 space-y-3"
        style={{
          background: "rgba(34,197,94,0.05)",
          border: "1px solid rgba(34,197,94,0.2)",
        }}
      >
        <div className="flex items-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-lg bg-[#22c55e]/15 border border-[#22c55e]/25 flex items-center justify-center">
            <CreditCard className="w-3.5 h-3.5 text-[#22c55e]" />
          </div>
          <p className="text-sm font-bold text-[#4ade80]">
            Payment Instructions
          </p>
        </div>

        <div
          className="rounded-xl p-4 space-y-2"
          style={{
            background: "rgba(0,0,0,0.3)",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#6b7280]">UPI ID</span>
            <span className="font-mono text-[#e5e7eb] font-semibold">
              sristyx@upi
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#6b7280]">Bank Name</span>
            <span className="text-[#e5e7eb] font-semibold">HDFC Bank</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#6b7280]">Account</span>
            <span className="font-mono text-[#e5e7eb] font-semibold">
              XXXX-XXXX-4321
            </span>
          </div>
        </div>

        <p className="text-xs text-[#6b7280] leading-relaxed">
          After payment, enter the 12-character UTR ID below. Our team will
          manually verify before{" "}
          {isApprovalBased
            ? "reviewing your application"
            : "confirming your seat"}
          .
        </p>
      </div>

      <Field
        label="UTR ID / Transaction Reference"
        fieldId="reg-utr"
        error={errors.utrId}
        required
        hint="12 alphanumeric chars"
      >
        <div className="relative">
          <input
            id="reg-utr"
            type="text"
            placeholder="e.g. UTR12345ABCDE6"
            maxLength={12}
            value={form.utrId}
            onChange={(e) =>
              update("utrId", e.target.value.toUpperCase().replace(/\s/g, ""))
            }
            data-ocid="register.utr_input"
            className={`${inputBase(!!errors.utrId)} pr-16 tracking-[0.15em] font-mono uppercase`}
          />
          <span
            className={`absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono font-bold transition-colors ${
              form.utrId.length === 12 ? "text-[#22c55e]" : "text-[#374151]"
            }`}
          >
            {form.utrId.length}/12
          </span>
        </div>
        {/* UTR progress bar */}
        <div className="mt-2 h-1 bg-[#1f2937] rounded-full overflow-hidden">
          <motion.div
            animate={{ width: `${(form.utrId.length / 12) * 100}%` }}
            className="h-full rounded-full"
            style={{
              background:
                form.utrId.length === 12
                  ? "linear-gradient(90deg, #22c55e, #4ade80)"
                  : "linear-gradient(90deg, #3b82f6, #6366f1)",
            }}
          />
        </div>
      </Field>

      {/* Screenshot upload placeholder */}
      <Field
        label="Payment Screenshot"
        fieldId="reg-screenshot"
        hint="Optional — image URL"
      >
        <div className="space-y-2">
          <div
            className="rounded-xl p-4 text-center border-dashed cursor-pointer transition-all"
            style={{
              border: "1.5px dashed rgba(34,197,94,0.25)",
              background: "rgba(34,197,94,0.03)",
            }}
          >
            <Upload className="w-5 h-5 text-[#4b5563] mx-auto mb-2" />
            <p className="text-xs text-[#4b5563]">
              Drag & drop or paste image URL below
            </p>
          </div>
          <input
            id="reg-screenshot"
            type="url"
            placeholder="https://i.imgur.com/... or paste URL"
            value={form.screenshotUrl}
            onChange={(e) => update("screenshotUrl", e.target.value)}
            data-ocid="register.screenshot_input"
            className={inputBase(false)}
          />
        </div>
      </Field>

      {/* Confirmation checkbox */}
      <div className="mt-3">
        <label
          className="flex items-start gap-3 cursor-pointer group p-4 rounded-2xl transition-all"
          style={{
            border: errors.confirmed
              ? "1px solid rgba(248,113,113,0.3)"
              : "1px solid rgba(255,255,255,0.06)",
            background: "rgba(255,255,255,0.02)",
          }}
        >
          {/* Custom checkbox */}
          <div className="relative mt-0.5 flex-shrink-0">
            <input
              type="checkbox"
              checked={form.confirmed}
              onChange={(e) => update("confirmed", e.target.checked)}
              data-ocid="register.confirm_checkbox"
              className="sr-only"
            />
            <div
              className="w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all"
              style={{
                background: form.confirmed ? "#22c55e" : "transparent",
                borderColor: form.confirmed
                  ? "#22c55e"
                  : errors.confirmed
                    ? "#f87171"
                    : "#374151",
              }}
              onClick={() => update("confirmed", !form.confirmed)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  update("confirmed", !form.confirmed);
                }
              }}
            >
              {form.confirmed && (
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                >
                  <CheckCircle2 className="w-3 h-3 text-[#071a10]" />
                </motion.div>
              )}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-[#c4c9d4] leading-relaxed">
              I confirm that I have made the payment and the UTR ID provided is
              correct.
            </p>
            <p className="text-xs text-[#4b5563] mt-0.5">
              False information may result in rejection.
            </p>
          </div>
        </label>
        <AnimatePresence>
          {errors.confirmed && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="text-xs text-[#f87171] mt-2 ml-1"
              data-ocid="register.field_error"
            >
              {errors.confirmed}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ─── Reusable components ─────────────────────────────────────────────── */

interface PremiumInputProps {
  id: string;
  type: string;
  placeholder: string;
  value: string;
  icon: React.ReactNode;
  hasError: boolean;
  onChange: (v: string) => void;
  dataOcid: string;
}

function PremiumInput({
  id,
  type,
  placeholder,
  value,
  icon,
  hasError,
  onChange,
  dataOcid,
}: PremiumInputProps) {
  return (
    <div className="relative group">
      <div
        className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors"
        style={{ color: hasError ? "#f87171" : value ? "#22c55e" : "#4b5563" }}
      >
        {icon}
      </div>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        data-ocid={dataOcid}
        className={`${inputBase(hasError)} pl-11`}
      />
    </div>
  );
}

function Field({
  label,
  fieldId,
  error,
  hint,
  required,
  children,
}: {
  label: string;
  fieldId: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label
          htmlFor={fieldId}
          className="text-xs font-bold uppercase tracking-wider text-[#6b7280]"
        >
          {label}
          {required && <span className="text-[#f87171] ml-0.5">*</span>}
        </label>
        {hint && (
          <span
            className="text-[10px] font-medium px-2 py-0.5 rounded-full"
            style={{ background: "rgba(255,255,255,0.05)", color: "#4b5563" }}
          >
            {hint}
          </span>
        )}
      </div>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs text-[#f87171] flex items-center gap-1"
            data-ocid="register.field_error"
          >
            <span className="w-1 h-1 rounded-full bg-[#f87171] flex-shrink-0" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function inputBase(hasError: boolean) {
  return [
    "w-full px-4 py-3 rounded-xl text-[#e5e7eb] text-sm placeholder:text-[#2d3748]",
    "focus:outline-none transition-all duration-200",
    hasError
      ? "border border-[#f87171]/60 focus:border-[#f87171] bg-[rgba(248,113,113,0.05)]"
      : "border border-[rgba(255,255,255,0.07)] focus:border-[rgba(34,197,94,0.5)] hover:border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] focus:bg-[rgba(34,197,94,0.04)]",
  ].join(" ");
}

function textareaClass(hasError: boolean) {
  return `${inputBase(hasError)} resize-none leading-relaxed`;
}
