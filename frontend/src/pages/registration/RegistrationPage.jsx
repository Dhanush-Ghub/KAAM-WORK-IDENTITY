
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Languages,
  UserRound,
  BriefcaseBusiness,
  ShieldCheck,
  FileText,
} from "lucide-react";

import MobileVerification from "./MobileVerification";
import PersonalDetails from "./PersonalDetails";
import ProfessionalDetails from "./ProfessionalDetails";
import IdentityVerification from "./IdentityVerification";
import FloatingVoiceButton from "../../components/voice/FloatingVoiceButton";

const API_BASE = import.meta.env.DEV ? "http://localhost:8000" : "";

function Section({ title, icon: Icon, children }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
      <div className="mb-4 flex items-center gap-2">
        <Icon size={19} className="text-[#54245E]" />
        <h3 className="font-semibold text-gray-800">{title}</h3>
      </div>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function Detail({ label, value }) {
  let displayValue = value;

  if (Array.isArray(value)) {
    displayValue = value.join(", ");
  }

  if (
    displayValue === null ||
    displayValue === undefined ||
    displayValue === ""
  ) {
    displayValue = "Not provided";
  }

  if (typeof displayValue === "boolean") {
    displayValue = displayValue ? "Yes" : "No";
  }

  return (
    <div className="flex flex-col gap-1 border-b border-gray-100 py-2 sm:flex-row sm:justify-between">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="break-words text-sm font-medium text-gray-800 sm:max-w-[60%] sm:text-right">
        {String(displayValue)}
      </span>
    </div>
  );
}

const languages = [
  { name: "English", nativeName: "English", code: "en-IN" },
  { name: "Hindi", nativeName: "हिन्दी", code: "hi-IN" },
  { name: "Telugu", nativeName: "తెలుగు", code: "te-IN" },
  { name: "Kannada", nativeName: "ಕನ್ನಡ", code: "kn-IN" },
];

const steps = [
  "Mobile Verification",
  "Language",
  "Personal Details",
  "Professional Details",
  "Identity Verification",
  "Accuracy Declaration",
  "Review & Submit",
];

export default function RegistrationPage() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("en-IN");

  const [personalDetails, setPersonalDetails] = useState({});
  const [professionalDetails, setProfessionalDetails] = useState({});
  const [verificationDetails, setVerificationDetails] = useState({});

  const [accuracyConsent, setAccuracyConsent] = useState(false);
  const [accuracyTimestamp, setAccuracyTimestamp] = useState("");

  const [completed, setCompleted] = useState(false);
  const [kaamId, setKaamId] = useState("");
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const selectedLanguageName =
    languages.find((language) => language.code === selectedLanguage)?.name ||
    "English";

  const handleAccuracyChange = (checked) => {
    setAccuracyConsent(checked);
    setAccuracyTimestamp(checked ? new Date().toISOString() : "");
  };

  // Save the worker profile in the actual KAAM backend.
  const handleSubmit = async () => {
    if (!accuracyConsent || saving) return;

    setSaving(true);
    setSubmitError("");

    const skills = professionalDetails.skills || [];

    const payload = {
      full_name: personalDetails.full_name || "",
      mobile_number: mobile,
      profession: professionalDetails.profession || "",
      skills: Array.isArray(skills)
        ? skills
        : String(skills)
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean),
      experience_years: String(
        professionalDetails.experience ||
        professionalDetails.experience_years ||
        ""
      ),
      state: personalDetails.state || "Karnataka",
      city: personalDetails.city || "",
      locality: personalDetails.locality || "",
      preferred_working_areas:
        personalDetails.preferred_working_areas || "",
      introduction: professionalDetails.introduction || "",
      consent: true,
    };

    try {
      const response = await fetch(
        `${API_BASE}/api/workers/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : "Registration failed. Please check your details."
        );
      }

      if (!data.kaam_id) {
        throw new Error("The server did not return a KAAM ID.");
      }

      setKaamId(data.kaam_id);
      setCompleted(true);
    } catch (error) {
      console.error("KAAM registration error:", error);
      setSubmitError(
        error.message || "Unable to connect to the KAAM server."
      );
    } finally {
      setSaving(false);
    }
  };

  const goBack = () => {
    if (step === 1) {
      navigate("/worker");
      return;
    }

    setStep((currentStep) => currentStep - 1);
  };

  if (completed) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-10">
        <div className="mx-auto max-w-lg rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
            <CheckCircle2 size={36} className="text-green-600" />
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Registration Successful!
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            Your professional profile has been saved successfully in KAAM.
          </p>

          <div className="mt-6 rounded-xl border border-[#54245E]/20 bg-[#54245E]/5 p-5">
            <p className="text-sm text-gray-600">
              Your KAAM ID
            </p>

            <p className="mt-2 break-all text-2xl font-bold tracking-wide text-[#54245E]">
              {kaamId}
            </p>

            <p className="mt-2 text-xs text-gray-500">
              Keep this ID safe. It represents your professional identity on KAAM.
            </p>
          </div>

          <div className="mt-5 rounded-xl bg-gray-50 p-4 text-left">
            <Detail label="Name" value={personalDetails.full_name} />
            <Detail
              label="Profession"
              value={professionalDetails.profession}
            />
            <Detail label="Mobile" value={mobile} />
            <Detail label="City" value={personalDetails.city} />
            <Detail label="Language" value={selectedLanguageName} />
            <Detail label="Mobile Verified" value="Yes" />
            <Detail label="Identity Status" value="Not verified" />
          </div>

          <p className="mt-5 text-xs leading-relaxed text-gray-500">
            Your mobile number has been verified using the demo OTP.
            Identity verification is a separate process and has not yet
            been completed.
          </p>

          <button
            type="button"
            onClick={() => navigate("/worker")}
            className="mt-6 w-full rounded-lg bg-[#54245E] px-5 py-3 font-medium text-white hover:bg-[#401847]"
          >
            Back to Worker Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 pb-28 sm:py-10">
      <div className="mx-auto max-w-2xl">
        <button
          type="button"
          onClick={goBack}
          className="mb-5 flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#54245E]"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Worker Registration
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            Create your professional identity with KAAM.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">
              Step {step} of {steps.length}
            </span>

            <span className="text-sm text-gray-500">
              {Math.round((step / steps.length) * 100)}%
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-[#54245E] transition-all"
              style={{
                width: `${(step / steps.length) * 100}%`,
              }}
            />
          </div>

          <p className="mt-2 text-sm font-medium text-[#54245E]">
            {steps[step - 1]}
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
          {/* STEP 1: MOBILE VERIFICATION */}
          {step === 1 && (
            <MobileVerification
              onVerified={(number) => {
                setMobile(number);
                setStep(2);
              }}
            />
          )}

          {/* STEP 2: LANGUAGE SELECTION */}
          {step === 2 && (
            <div>
              <div className="mb-5 flex items-center gap-3">
                <Languages className="text-[#54245E]" size={24} />

                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Choose Your Language
                  </h2>

                  <p className="text-sm text-gray-500">
                    Select the language you are comfortable speaking.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {languages.map((language) => (
                  <button
                    key={language.code}
                    type="button"
                    onClick={() => setSelectedLanguage(language.code)}
                    className={`rounded-xl border p-4 text-left transition ${
                      selectedLanguage === language.code
                        ? "border-[#54245E] bg-[#54245E]/5 ring-1 ring-[#54245E]"
                        : "border-gray-200 hover:border-[#54245E]/50"
                    }`}
                  >
                    <p className="font-semibold text-gray-900">
                      {language.nativeName}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      {language.name}
                    </p>
                  </button>
                ))}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-gray-500">
                Your selection will be used for voice recognition. The current
                prototype does not automatically translate all screen text
                or provide spoken responses.
              </p>

              <button
                type="button"
                onClick={() => setStep(3)}
                className="mt-6 w-full rounded-lg bg-[#54245E] px-5 py-3 font-medium text-white hover:bg-[#401847]"
              >
                Continue
              </button>
            </div>
          )}

          {/* STEP 3: PERSONAL DETAILS */}
          {step === 3 && (
            <PersonalDetails
              onComplete={(details) => {
                setPersonalDetails(details);
                setStep(4);
              }}
            />
          )}

          {/* STEP 4: PROFESSIONAL DETAILS */}
          {step === 4 && (
            <ProfessionalDetails
              onComplete={(details) => {
                setProfessionalDetails(details);
                setStep(5);
              }}
            />
          )}

          {/* STEP 5: IDENTITY VERIFICATION */}
          {step === 5 && (
            <IdentityVerification
              onComplete={(details) => {
                setVerificationDetails(details);
                setStep(6);
              }}
            />
          )}

          {/* STEP 6: ACCURACY DECLARATION */}
          {step === 6 && (
            <div>
              <div className="mb-5 flex items-center gap-3">
                <ShieldCheck className="text-[#54245E]" size={24} />

                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Accuracy Declaration
                  </h2>

                  <p className="text-sm text-gray-500">
                    Confirm that the information you provided is accurate.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={accuracyConsent}
                    onChange={(event) =>
                      handleAccuracyChange(event.target.checked)
                    }
                    className="mt-1 h-4 w-4 accent-[#54245E]"
                  />

                  <span className="text-sm leading-relaxed text-gray-700">
                    I declare that the personal and professional information
                    provided by me is true and accurate to the best of my
                    knowledge. I understand that false information may affect
                    the verification of my KAAM profile.
                  </span>
                </label>
              </div>

              <button
                type="button"
                disabled={!accuracyConsent}
                onClick={() => setStep(7)}
                className="mt-6 w-full rounded-lg bg-[#54245E] px-5 py-3 font-medium text-white hover:bg-[#401847] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Continue to Review
              </button>
            </div>
          )}

          {/* STEP 7: REVIEW AND SUBMIT */}
          {step === 7 && (
            <div>
              <div className="mb-5 flex items-center gap-3">
                <FileText className="text-[#54245E]" size={24} />

                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Review Your Details
                  </h2>

                  <p className="text-sm text-gray-500">
                    Check your information before submitting.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <Section title="Mobile Verification" icon={ShieldCheck}>
                  <Detail label="Mobile Number" value={mobile} />
                  <Detail label="Mobile Verified" value="Yes" />
                </Section>

                <Section title="Language Preference" icon={Languages}>
                  <Detail
                    label="Selected Language"
                    value={selectedLanguageName}
                  />
                  <Detail
                    label="Recognition Language"
                    value={selectedLanguage}
                  />
                </Section>

                <Section title="Personal Details" icon={UserRound}>
                  <Detail
                    label="Full Name"
                    value={personalDetails.full_name}
                  />
                  <Detail label="City" value={personalDetails.city} />
                  <Detail
                    label="Locality"
                    value={personalDetails.locality}
                  />
                  <Detail
                    label="Consent Given"
                    value={personalDetails.consent_given}
                  />
                </Section>

                <Section
                  title="Professional Details"
                  icon={BriefcaseBusiness}
                >
                  <Detail
                    label="Profession"
                    value={professionalDetails.profession}
                  />
                  <Detail
                    label="Skills"
                    value={professionalDetails.skills}
                  />
                  <Detail
                    label="Experience"
                    value={professionalDetails.experience}
                  />
                  <Detail
                    label="Introduction"
                    value={professionalDetails.introduction}
                  />
                </Section>

                <Section title="Identity Verification" icon={ShieldCheck}>
                  <Detail
                    label="Document Type"
                    value={verificationDetails.document_type}
                  />
                  <Detail
                    label="Document"
                    value={verificationDetails.document_name}
                  />
                  <Detail
                    label="Verification Status"
                    value={verificationDetails.document_status}
                  />

                  <p className="pt-2 text-xs text-gray-500">
                    Aadhaar verification is coming later. Do not enter or
                    upload Aadhaar numbers, OTPs or biometric information.
                  </p>
                </Section>

                <Section title="Accuracy Declaration" icon={CheckCircle2}>
                  <Detail
                    label="Declaration Accepted"
                    value={accuracyConsent}
                  />
                  <Detail
                    label="Declaration Time"
                    value={
                      accuracyTimestamp
                        ? new Date(accuracyTimestamp).toLocaleString()
                        : "Not provided"
                    }
                  />
                </Section>
              </div>

              {submitError && (
                <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  {submitError}
                </p>
              )}

              <button
                type="button"
                disabled={!accuracyConsent || saving}
                onClick={handleSubmit}
                className="mt-6 w-full rounded-lg bg-[#54245E] px-5 py-3 font-semibold text-white hover:bg-[#401847] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {saving ? "Saving Your Profile..." : "Submit Registration"}
              </button>

              <p className="mt-3 text-center text-xs text-gray-500">
                Your KAAM ID will be generated after your profile is saved.
              </p>
            </div>
          )}
        </div>
      </div>

      <FloatingVoiceButton
        language={selectedLanguage}
        onTranscript={(text, metadata) => {
          console.log(text, metadata);
        }}
      />
    </div>
  );
}
