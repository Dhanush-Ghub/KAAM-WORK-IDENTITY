
import { useRef, useState } from "react";
import { Mic, MicOff } from "lucide-react";

export default function FloatingVoiceButton({
  onTranscript,
  language = "en-IN",
}) {
  const recognitionRef = useRef(null);
  const [recording, setRecording] = useState(false);
  const [message, setMessage] = useState("");

  const startRecording = () => {
    if (recording) return;

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessage("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    // Use the worker's selected language
    recognition.lang = language;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
  setRecording(true);
  setMessage(`Listening in: ${recognition.lang}`);
  console.log("Requested recognition language:", recognition.lang);
};

    recognition.onresult = (event) => {
  const transcript = event.results[0][0].transcript;
  const confidence = event.results[0][0].confidence;

  console.log("Selected language:", language);
  console.log("Recognition language:", recognition.lang);
  console.log("Transcript:", transcript);
  console.log("Confidence:", confidence);

  onTranscript?.(transcript, {
    language,
    confidence,
  });

  setMessage(`Heard: ${transcript}`);
};

    recognition.onerror = (event) => {
      setMessage(
        event.error === "not-allowed"
          ? "Microphone permission denied."
          : "Unable to recognize speech. Please try again."
      );
    };

    recognition.onend = () => {
      setRecording(false);
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch {
      setMessage("Please try recording again.");
    }
  };

  const stopRecording = () => {
    recognitionRef.current?.stop();
    setRecording(false);
  };

  return (
    <>
      {message && (
        <div className="fixed bottom-24 right-5 z-50 max-w-xs bg-white shadow-lg border rounded-xl p-3 text-sm">
          {message}
        </div>
      )}

      <button
        type="button"
        aria-label="Press and hold to speak"
        onPointerDown={(e) => {
          e.preventDefault();

          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // Pointer capture may not be available.
          }

          startRecording(e);
        }}
        onPointerUp={stopRecording}
        onPointerCancel={stopRecording}
        className={`fixed bottom-6 right-5 z-50 w-16 h-16 rounded-full shadow-xl flex items-center justify-center text-white transition ${
          recording
            ? "bg-red-600 scale-110"
            : "bg-[#54245E] hover:bg-[#401847]"
        }`}
      >
        {recording ? <MicOff size={28} /> : <Mic size={28} />}
      </button>
    </>
  );
}
