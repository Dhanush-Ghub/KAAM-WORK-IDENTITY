
import { useState } from "react";
import { UserRound, ShieldCheck, MapPin } from "lucide-react";

export default function PersonalDetails({ onComplete }) {
  const [consent, setConsent] = useState(false);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [locality, setLocality] = useState("");
  const [consentTime, setConsentTime] = useState(null);
  const [error, setError] = useState("");

  const handleConsent = (checked) => {
    setConsent(checked);
    setConsentTime(checked ? new Date().toISOString() : null);
  };

  const submit = () => {
    if (!consent) {
      setError("Please provide consent.");
      return;
    }

    if (!name.trim() || !city.trim() || !locality.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    onComplete({
      full_name: name.trim(),
      city: city.trim(),
      locality: locality.trim(),
      consent_given: true,
      consent_timestamp: consentTime,
    });
  };

  return (
    <section className="bg-white border rounded-2xl p-5 md:p-7 space-y-5">

      <div className="flex items-center gap-3">
        <UserRound size={24} className="text-[#54245E]" />
        <div>
          <h2 className="text-lg font-bold">Personal Details</h2>
          <p className="text-sm text-gray-500">
            Tell us about yourself and where you are located.
          </p>
        </div>
      </div>

      <div className="border rounded-xl p-4">
        <div className="flex items-center gap-2 text-[#54245E] font-semibold">
          <ShieldCheck size={19} />
          Data Collection Consent
        </div>

        <p className="text-sm text-gray-600 mt-3 leading-relaxed">
          I voluntarily consent to KAAM collecting and processing
          my personal and professional information to create and
          manage my professional identity in accordance with
          its Privacy Policy.
        </p>

        <label className="flex gap-3 items-start mt-4 cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => handleConsent(e.target.checked)}
            className="mt-1 accent-[#54245E]"
          />
          <span className="text-sm font-medium">
            I agree to the collection and processing of my data.
          </span>
        </label>
      </div>

      {consent && (
        <div className="space-y-4">

          <div>
            <label className="block text-sm font-medium mb-2">
              Full Name *
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full border rounded-xl px-4 py-3"
            />
          </div>

          <div className="flex items-center gap-2 font-semibold text-[#54245E]">
            <MapPin size={19} />
            Service Location
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              City *
            </label>
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter your city"
              className="w-full border rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Area / Locality *
            </label>
            <input
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              placeholder="Enter your area or locality"
              className="w-full border rounded-xl px-4 py-3"
            />
          </div>

        </div>
      )}

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      <button
        disabled={!consent || !name.trim() || !city.trim() || !locality.trim()}
        onClick={submit}
        className="w-full bg-[#54245E] text-white rounded-xl py-3 font-semibold disabled:opacity-40"
      >
        Continue to Professional Details
      </button>
    </section>
  );
}
