import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  ShieldCheck,
  UserRound,
  Smartphone,
  LockKeyhole,
  ArrowLeft,
} from "lucide-react";

import FloatingVoiceButton from "../components/voice/FloatingVoiceButton";

const API_BASE = import.meta.env.DEV ? "http://localhost:8000" : "";

async function api(path, body) {
  const response = await fetch(`${API_BASE}${path}`, body === undefined ? {} : {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(typeof data.detail === "string" ? data.detail : "Request failed. Please try again.");
  return data;
}

export default function WelcomePage() {
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [demoOtp, setDemoOtp] = useState("");
  const [requestedPhone, setRequestedPhone] = useState("");

  // Handle voice input
  const handleVoiceTranscript = (transcript) => {
    const spokenText = transcript.trim();

    setError("");

    if (loading) return;
    if (!otpSent) {
      setIdentifier(spokenText.replace(/\D/g, "").slice(0, 10));
    } else {
      const digits = spokenText.replace(/\D/g, "");
      setOtp(digits.slice(0, 6));
    }
  };

  const handleSendOTP = async () => {
    setError("");
    const phone = identifier.trim();
    if (!/^\d{10}$/.test(phone)) {
      setError("Enter your registered 10-digit mobile number.");
      return;
    }
    setLoading(true);
    try {
      const data = await api("/api/auth/otp/request", { phone });
      setRequestedPhone(phone);
      setDemoOtp(data.demo_otp || "");
      setOtpSent(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    setError("");
    if (!/^\d{6}$/.test(otp)) {
      setError("Enter a valid 6-digit OTP.");
      return;
    }
    setLoading(true);
    try {
      const result = await api("/api/auth/otp/verify", { phone: requestedPhone, otp });
      if (!result.verified) throw new Error("OTP verification failed.");
      const worker = await api(`/api/workers/me?phone=${encodeURIComponent(requestedPhone)}`);
      if (!worker.kaam_id) throw new Error("Worker profile not found.");
      localStorage.setItem("kaam_worker_session", JSON.stringify({ phone: requestedPhone, kaam_id: worker.kaam_id }));
      navigate("/worker/dashboard", {
        replace: true,
        state: { identifier: requestedPhone, worker },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <main className="min-h-screen bg-[#f8f6fa] flex items-center justify-center px-4 py-8 sm:px-8">

        <div className="w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl">

          <div className="grid grid-cols-1 md:grid-cols-2">

            {/* LEFT SECTION */}
            <section className="flex flex-col justify-center bg-[#54245E] px-7 py-12 text-white sm:px-12 md:py-16">

              <div className="mb-12 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <BriefcaseBusiness size={25} />
                </div>

                <span className="text-3xl font-bold tracking-wide">
                  KAAM
                </span>
              </div>

              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-purple-200">
                Your Work Deserves an Identity
              </p>

              <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Welcome to KAAM!
              </h1>

              <p className="mt-6 max-w-md text-sm leading-7 text-purple-100 sm:text-base">
                Your skills deserve recognition. Build your professional
                identity, showcase your experience and establish trust
                through your completed work.
              </p>

              <div className="mt-10 space-y-5">

                <div className="flex items-center gap-3">
                  <ShieldCheck size={21} className="shrink-0 text-purple-200" />
                  <span className="text-sm text-purple-100">
                    Build a trusted professional identity
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <BriefcaseBusiness size={21} className="shrink-0 text-purple-200" />
                  <span className="text-sm text-purple-100">
                    Showcase your skills and completed work
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <UserRound size={21} className="shrink-0 text-purple-200" />
                  <span className="text-sm text-purple-100">
                    Get recognised for your experience
                  </span>
                </div>

              </div>

            </section>

            {/* RIGHT SECTION - WORKER LOGIN */}
            <section className="flex flex-col items-center justify-center px-6 py-12 sm:px-12 md:py-16">

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#54245E]/10 text-[#54245E]">
                <UserRound size={32} />
              </div>

              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                Welcome Back!
              </h2>

              <p className="mt-3 max-w-sm text-center text-sm leading-6 text-gray-500">
                Sign in using your registered mobile number.
              </p>

              {/* IDENTIFIER INPUT */}
              <div className="mt-8 w-full max-w-sm">

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Mobile Number
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-gray-300 px-4 py-3 focus-within:border-[#54245E] focus-within:ring-2 focus-within:ring-[#54245E]/20">

                  <Smartphone size={20} className="shrink-0 text-gray-400" />

                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      setOtpSent(false);
                      setOtp("");
                      setError("");
                    }}
                    disabled={otpSent || loading}
                    placeholder="Enter registered mobile number"
                    className="w-full min-w-0 bg-transparent text-sm outline-none disabled:text-gray-500"
                  />

                </div>

                {/* SEND OTP BUTTON */}
                {!otpSent && (
                  <button
                    type="button"
                    onClick={handleSendOTP}
                    disabled={loading}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#54245E] px-5 py-3.5 font-semibold text-white transition hover:bg-[#401847] disabled:opacity-60"
                  >
                    {loading ? "Sending OTP..." : "Send OTP"}
                    {!loading && <ArrowRight size={18} />}
                  </button>
                )}

                {/* OTP SECTION */}
                {otpSent && (
                  <div className="mt-6">

                    <div className="mb-4 flex items-center justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          OTP Verification
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                          {demoOtp ? `Demo OTP: ${demoOtp} (no SMS sent)` : "Enter your 6-digit OTP."}
                        </p>
                      </div>

                      <LockKeyhole size={22} className="shrink-0 text-[#54245E]" />
                    </div>

                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => {
                        setOtp(e.target.value.replace(/\D/g, ""));
                        setError("");
                      }}
                      placeholder="Enter 6-digit OTP"
                      className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#54245E] focus:ring-2 focus:ring-[#54245E]/20"
                    />

                    <button
                      type="button"
                      onClick={handleLogin}
                      disabled={loading}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#54245E] px-5 py-3.5 font-semibold text-white transition hover:bg-[#401847]"
                    >
                      {loading ? "Verifying..." : "Verify & Login"}
                      <ArrowRight size={18} />
                    </button>

                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => {
                        setOtpSent(false);
                        setOtp("");
                        setError("");
                      }}
                      className="mt-4 flex w-full items-center justify-center gap-2 text-sm font-medium text-[#54245E] hover:underline"
                    >
                      <ArrowLeft size={15} />
                      Change Mobile Number
                    </button>

                    <p className="mt-3 text-center text-xs text-gray-400">
                      To request another OTP, change or re-enter your mobile number.
                    </p>

                  </div>
                )}

                {/* ERROR MESSAGE */}
                {error && (
                  <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-center text-sm text-red-600">
                    {error}
                  </p>
                )}

                <p className="mt-6 text-center text-xs leading-5 text-gray-400">
                  Demo login — not production authentication.
                </p>

              </div>

              <div className="mt-8 w-full max-w-sm border-t border-gray-200 pt-6 text-center">
                <p className="text-xs leading-6 text-gray-400">
                  KAAM – Because every skilled worker deserves
                  to have their work recognised.
                </p>
              </div>

            </section>

          </div>

        </div>

      </main>

      {/* FIXED FLOATING VOICE BUTTON */}
      <FloatingVoiceButton
        onTranscript={handleVoiceTranscript}
        language="en-IN"
      />
    </>
  );
}
