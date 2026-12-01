import { useEffect, useRef, useState } from "react";
import { Mic, MicOff, X, Send } from "lucide-react";

export default function FloatingVoiceButton({
  onTranscript,
  language = "en-IN",
}) {
  const recognitionRef = useRef(null);
  const busyRef = useRef(false);

  const [recording, setRecording] = useState(false);
  const [message, setMessage] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);
  const [typedText, setTypedText] = useState("");

  const languageMap = {
    English: "en-IN",
    Hindi: "hi-IN",
    Kannada: "kn-IN",
    Telugu: "te-IN",
    Tamil: "ta-IN",
    Malayalam: "ml-IN",
    Marathi: "mr-IN",
    Bengali: "bn-IN",
    Gujarati: "gu-IN",
  };

  const recognitionLanguage =
    languageMap[language] || language || "en-IN";

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.onend = null;
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onstart = null;
        recognitionRef.current.abort();
      }
    };
  }, []);

  function deliverTranscript(transcript, confidence = null) {
    const text = transcript.trim();

    if (!text) return;

    setMessage(`Heard: ${text}`);

    onTranscript?.(text, {
      language: recognitionLanguage,
      confidence,
    });
  }

  function startRecording() {
    if (busyRef.current) return;

    setPanelOpen(true);

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessage(
        "Speech recognition is unavailable. Try Chrome or Edge, or type your request below."
      );
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = recognitionLanguage;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognitionRef.current = recognition;
    busyRef.current = true;

    setRecording(true);
    setMessage("Starting microphone...");

    recognition.onstart = () => {
      setRecording(true);
      setMessage("Listening... Speak naturally.");
    };

    recognition.onresult = (event) => {
      let interim = "";
      let finalText = "";
      let confidence = null;

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {
        const result = event.results[i];

        if (result.isFinal) {
          finalText += result[0].transcript + " ";
          confidence = result[0].confidence;
        } else {
          interim += result[0].transcript + " ";
        }
      }

      if (finalText.trim()) {
        deliverTranscript(finalText, confidence);
      } else if (interim.trim()) {
        setMessage(`Listening: ${interim}`);
      }
    };

    recognition.onerror = (event) => {
      const errors = {
        "not-allowed":
          "Microphone permission denied. Allow microphone access in your browser.",
        "no-speech":
          "No speech detected. Please try again.",
        "audio-capture":
          "No microphone detected.",
        network:
          "Speech recognition network error. Try again or type below.",
        "language-not-supported":
          "This speech recognition language is unavailable.",
        aborted:
          "Recording cancelled.",
      };

      setMessage(
        errors[event.error] ||
          "Unable to recognize speech. Please try again."
      );

      setRecording(false);
      busyRef.current = false;
    };

    recognition.onend = () => {
      setRecording(false);
      busyRef.current = false;
      recognitionRef.current = null;
    };

    try {
      recognition.start();
    } catch {
      busyRef.current = false;
      setRecording(false);
      setMessage("Unable to start microphone. Please try again.");
    }
  }

  function stopRecording() {
    try {
      recognitionRef.current?.stop();
      setMessage("Processing your speech...");
    } catch {
      setRecording(false);
      busyRef.current = false;
    }
  }

  function toggleRecording() {
    if (busyRef.current) {
      stopRecording();
    } else {
      startRecording();
    }
  }

  function submitTypedText(event) {
    event.preventDefault();

    if (!typedText.trim()) return;

    deliverTranscript(typedText);
    setTypedText("");
  }

  function closePanel() {
    if (busyRef.current) {
      recognitionRef.current?.abort();
    }

    setPanelOpen(false);
  }

  return (
    <>
      {panelOpen && (
        <div className="fixed bottom-24 right-5 z-50 w-[calc(100%-40px)] max-w-sm rounded-2xl border border-gray-200 bg-white p-5 shadow-xl">

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-purple-50 p-2 text-[#54245E]">
                <Mic size={20} />
              </div>

              <h3 className="font-bold text-[#54245E]">
                Talk to KAAM
              </h3>
            </div>

            <button
              type="button"
              onClick={closePanel}
              aria-label="Close voice assistant"
              className="text-gray-400 hover:text-gray-700"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mt-4 rounded-xl bg-[#f8f6fa] p-4">
            {recording && (
              <div className="mb-3 flex items-center gap-2">
                <span className="h-3 w-3 animate-pulse rounded-full bg-red-500" />

                <span className="text-xs font-medium text-red-600">
                  Microphone active
                </span>
              </div>
            )}

            <p
              aria-live="polite"
              className="break-words text-sm leading-6 text-gray-700"
            >
              {message || "How can I help you?"}
            </p>
          </div>

          <p className="mt-3 text-xs text-gray-400">
            Language: {recognitionLanguage}
          </p>

          <form
            onSubmit={submitTypedText}
            className="mt-4 flex gap-2"
          >
            <input
              value={typedText}
              onChange={(e) => setTypedText(e.target.value)}
              placeholder="Or type your request..."
              className="min-w-0 flex-1 rounded-xl border border-gray-300 px-3 py-3 text-sm outline-none focus:border-[#54245E]"
            />

            <button
              type="submit"
              disabled={!typedText.trim() || recording}
              aria-label="Submit request"
              className="rounded-xl bg-[#54245E] px-3 text-white disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </form>

          <p className="mt-3 text-center text-xs text-gray-400">
            Tap the microphone to start or stop speaking.
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={toggleRecording}
        aria-label={
          recording ? "Stop recording" : "Start recording"
        }
        aria-pressed={recording}
        className={`fixed bottom-6 right-5 z-50 flex h-16 w-16 items-center justify-center rounded-full text-white shadow-xl transition ${
          recording
            ? "scale-110 animate-pulse bg-red-600"
            : "bg-[#54245E] hover:bg-[#401847]"
        }`}
      >
        {recording ? (
          <MicOff size={28} />
        ) : (
          <Mic size={28} />
        )}
      </button>
    </>
  );
}