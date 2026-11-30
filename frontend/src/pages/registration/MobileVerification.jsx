
import { useState } from "react";
import { ShieldCheck, Smartphone, Lock } from "lucide-react";

export default function MobileVerification({ onVerified }) {
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [sent, setSent] = useState(false);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState("");

  // Demo-only OTP. Replace with an SMS provider in production.
  const DEMO_OTP = "123456";

  const sendOTP = () => {
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    setError("");
    setSent(true);
    setOtp("");

  };

  const verifyOTP = () => {
    if (otp !== DEMO_OTP) {
      setError("Incorrect demo OTP. Please try again.");
      return;
    }

    setError("");
    setVerified(true);
    onVerified(mobile);
  };

  return (
    <section className="bg-white border border-gray-200 rounded-2xl p-5 md:p-7">
      <div className="flex items-center gap-3 mb-5">
        <div className="bg-[#54245E]/10 text-[#54245E] p-3 rounded-xl">
          <Smartphone size={23} />
        </div>
        <div>
          <h2 className="text-lg font-bold">Mobile Verification</h2>
          <p className="text-sm text-gray-500">
            Verify your mobile number to continue.
          </p>
        </div>
      </div>

      <label className="block text-sm font-medium mb-2">
        Mobile Number
      </label>

      <div className="flex gap-2">
        <span className="border rounded-xl px-3 py-3 bg-gray-50">
          +91
        </span>

        <input
          type="tel"
          inputMode="numeric"
          maxLength={10}
          value={mobile}
          disabled={verified}
          onChange={(e) =>
            setMobile(e.target.value.replace(/\D/g, ""))
          }
          placeholder="Enter 10-digit mobile number"
          className="flex-1 min-w-0 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#54245E] disabled:bg-gray-100"
        />
      </div>

      {!sent && !verified && (
        <button
          onClick={sendOTP}
          className="mt-4 w-full bg-[#54245E] text-white rounded-xl py-3 font-semibold hover:bg-[#401847]"
        >
          Send OTP
        </button>
      )}

      {sent && !verified && (
        <div className="mt-5 space-y-3">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <p className="text-sm font-semibold text-amber-900">
              Demo mode – Simulated OTP
            </p>
            <p className="text-sm text-amber-800 mt-1">
              Use 123456 to test verification. No SMS is sent.
            </p>
          </div>

          <label className="block text-sm font-medium">
            Enter OTP
          </label>

          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={otp}
            onChange={(e) =>
              setOtp(e.target.value.replace(/\D/g, ""))
            }
            placeholder="Enter 6-digit OTP"
            className="w-full border rounded-xl px-4 py-3 tracking-widest outline-none focus:ring-2 focus:ring-[#54245E]"
          />

          <button
            onClick={verifyOTP}
            className="w-full bg-[#54245E] text-white rounded-xl py-3 font-semibold"
          >
            Verify OTP
          </button>
        </div>
      )}

      {verified && (
        <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-center gap-2 text-green-800 font-semibold">
            <ShieldCheck size={20} />
            Mobile number verified
          </div>
          <p className="text-sm text-green-700 mt-1">
            +91 {mobile}
          </p>
          <div className="flex items-center gap-2 mt-3 text-xs text-green-700">
            <Lock size={14} />
            Mobile number is now locked.
          </div>
        </div>
      )}

      {error && (
        <p className="text-sm text-red-600 mt-3" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
