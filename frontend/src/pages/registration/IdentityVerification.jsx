
import { useState } from "react";
import { ShieldCheck, Upload, FileText, Info } from "lucide-react";

export default function IdentityVerification({ onComplete }) {
  const [documentType, setDocumentType] = useState("");
  const [document, setDocument] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const isAadhaar = documentType === "Aadhaar";

  const submitDocument = () => {
    if (!documentType || !document || isAadhaar) return;
    setSubmitted(true);
  };

  const continueNext = () => {
    onComplete({
      document_type: documentType || "Not provided",
      document_name: document?.name || null,
      document_status: submitted
        ? "Demo submission - Pending actual verification"
        : "Not submitted",
      mobile_verification: "Verified",
    });
  };

  return (
    <section className="bg-white border rounded-2xl p-5 md:p-7 space-y-5">

      <div className="flex items-center gap-3">
        <ShieldCheck size={25} className="text-[#54245E]" />
        <div>
          <h2 className="text-lg font-bold">Identity Verification</h2>
          <p className="text-sm text-gray-500">
            Verify your identity to build trust.
          </p>
        </div>
      </div>

      <div className="border rounded-xl p-4">
        <h3 className="font-semibold">Mobile Verification</h3>
        <p className="text-sm text-green-700 mt-2">
          Verified successfully
        </p>
      </div>

      <div className="border rounded-xl p-4 space-y-4">

        <h3 className="font-semibold">Document Verification</h3>

        <p className="text-sm text-gray-500">
          Document verification is optional during prototype registration.
        </p>

        <div>
          <label className="block text-sm font-medium mb-2">
            Document Type
          </label>

          <select
            value={documentType}
            onChange={(e) => {
              setDocumentType(e.target.value);
              setDocument(null);
              setSubmitted(false);
            }}
            className="w-full border rounded-xl px-4 py-3 bg-white"
          >
            <option value="">Select document type</option>
            <option value="Voter ID">Voter ID</option>
            <option value="Driving Licence">Driving Licence</option>
            <option value="Passport">Passport</option>
            <option value="Aadhaar">Aadhaar Card</option>
            <option value="Other">Other permitted document</option>
          </select>
        </div>

        {isAadhaar ? (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex gap-2 items-center text-blue-900 font-semibold">
              <Info size={19} />
              Aadhaar Verification
            </div>

            <p className="text-sm text-blue-800 mt-2 leading-relaxed">
              Aadhaar verification will be available through an
              authorised verification provider in a future integration.
              This prototype does not collect Aadhaar numbers, Aadhaar
              OTPs, biometrics or Aadhaar document uploads.
            </p>

            <span className="inline-block mt-3 text-xs font-semibold bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
              Coming Later
            </span>
          </div>
        ) : (
          <>
            <label className="border-2 border-dashed rounded-xl p-5 flex flex-col items-center cursor-pointer">
              <Upload size={25} className="text-[#54245E]" />

              <span className="text-sm font-medium mt-2">
                Upload document
              </span>

              <span className="text-xs text-gray-500 mt-1">
                Image or PDF
              </span>

              <input
                type="file"
                accept="image/*,.pdf"
                className="hidden"
                onChange={(e) => {
                  setDocument(e.target.files?.[0] || null);
                  setSubmitted(false);
                }}
              />
            </label>

            {document && (
              <div className="flex items-center gap-2 text-sm break-all">
                <FileText size={18} className="shrink-0" />
                {document.name}
              </div>
            )}

            <button
              type="button"
              disabled={!documentType || !document}
              onClick={submitDocument}
              className="w-full bg-[#54245E] text-white rounded-xl py-3 disabled:opacity-40"
            >
              Submit for Verification (Demo)
            </button>

            {submitted && (
              <p className="text-sm text-amber-700 bg-amber-50 p-3 rounded-lg">
                Demo submission recorded locally. Actual identity
                verification has not been performed.
              </p>
            )}
          </>
        )}
      </div>

      <button
        type="button"
        onClick={continueNext}
        className="w-full bg-[#54245E] text-white rounded-xl py-3 font-semibold"
      >
        Continue to Final Confirmation
      </button>

      <p className="text-xs text-gray-500 text-center">
        You can continue registration without submitting optional documents.
      </p>

    </section>
  );
}
