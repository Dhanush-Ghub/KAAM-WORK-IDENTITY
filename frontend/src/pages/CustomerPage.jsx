import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FloatingVoiceButton from "../components/voice/FloatingVoiceButton";

import {
  Search,
  MapPin,
  BriefcaseBusiness,
  ShieldCheck,
  ArrowLeft,
  ChevronRight,
  UserRound,
  Award,
  X,
  RefreshCw,
  Mic,
} from "lucide-react";

const API_BASE = import.meta.env.DEV
  ? "http://localhost:8000"
  : "";

const cardClass =
  "rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6";

const buttonClass =
  "rounded-xl bg-[#54245E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#401847]";

const inputClass =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#54245E] focus:ring-2 focus:ring-[#54245E]/10";

async function api(path) {
  const response = await fetch(`${API_BASE}${path}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      typeof data.detail === "string"
        ? data.detail
        : "Unable to retrieve worker information."
    );
  }

  return data;
}

function VerificationBadge({ status }) {
  const verified = status === "verified";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
        verified
          ? "bg-green-50 text-green-700"
          : "bg-amber-50 text-amber-700"
      }`}
    >
      <ShieldCheck size={14} />
      {verified ? "Identity Verified" : "Identity Not Verified"}
    </span>
  );
}

function WorkerCard({ worker, onViewProfile }) {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-[#54245E]/40 hover:shadow-md">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#54245E]/10 text-[#54245E]">
          <UserRound size={25} />
        </div>

        <div className="min-w-0">
          <h3 className="font-bold text-gray-900">
            {worker.full_name}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            {worker.profession}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-3 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <MapPin size={14} />
          {[worker.locality, worker.city]
            .filter(Boolean)
            .join(", ") || "Location not provided"}
        </span>

        <span className="flex items-center gap-1">
          <BriefcaseBusiness size={14} />
          {worker.experience_years || "Not specified"} years
          (Self-declared)
        </span>
      </div>

      <p className="mt-3 text-xs text-gray-400">
        KAAM ID: {worker.kaam_id}
      </p>

      <div className="mt-3">
        <VerificationBadge status={worker.identity_status} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {(worker.skills || []).slice(0, 4).map((skill, index) => (
          <span
            key={index}
            className="rounded-lg bg-purple-50 px-2.5 py-1.5 text-xs text-[#54245E]"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-5 rounded-xl bg-green-50 p-3">
        <p className="text-xl font-bold text-green-700">
          {worker.confirmed_jobs ?? "—"}
        </p>

        <p className="mt-1 text-xs text-green-700">
          Customer-confirmed jobs (Demo)
        </p>
      </div>

      <button
        onClick={onViewProfile}
        className={`${buttonClass} mt-5 flex w-full items-center justify-center gap-2`}
      >
        View Full Profile
        <ChevronRight size={17} />
      </button>
    </article>
  );
}

function WorkerProfile({ worker, onBack, onRefresh }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-medium text-[#54245E] hover:underline"
        >
          <ArrowLeft size={18} />
          Back to Search
        </button>

        <button
          onClick={onRefresh}
          className="flex items-center gap-2 rounded-lg border bg-white px-3 py-2 text-sm text-gray-600"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      <section className={cardClass}>
        <div className="flex flex-col gap-5 sm:flex-row">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#54245E]/10 text-[#54245E]">
            <UserRound size={42} />
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold text-gray-900">
              {worker.full_name}
            </h1>

            <p className="mt-2 text-gray-600">
              {worker.profession}
            </p>

            <div className="mt-3 flex flex-wrap gap-3 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <MapPin size={15} />
                {[worker.locality, worker.city]
                  .filter(Boolean)
                  .join(", ") || "Location not provided"}
              </span>

              <span className="flex items-center gap-1">
                <BriefcaseBusiness size={15} />
                {worker.experience_years || "Not specified"} years
                (Self-declared)
              </span>
            </div>

            <div className="mt-4">
              <VerificationBadge
                status={worker.identity_status}
              />
            </div>

            <p className="mt-3 text-xs text-gray-400">
              KAAM ID: {worker.kaam_id}
            </p>
          </div>
        </div>
      </section>

      <section className={cardClass}>
        <h2 className="flex items-center gap-2 font-bold text-gray-900">
          <Award size={20} className="text-[#54245E]" />
          Professional Experience
        </h2>

        <div className="mt-4 rounded-xl bg-blue-50 p-4">
          <p className="text-xl font-bold text-blue-800">
            {worker.experience_years || "Not specified"} Years
          </p>

          <p className="mt-1 text-sm text-blue-700">
            Self-Declared Experience
          </p>

          <p className="mt-2 text-xs leading-5 text-blue-600">
            Experience information provided by the worker.
            This is not independently verified by KAAM.
          </p>
        </div>
      </section>

      <section className={cardClass}>
        <h2 className="flex items-center gap-2 font-bold text-gray-900">
          <BriefcaseBusiness
            size={20}
            className="text-[#54245E]"
          />
          Skills and Specializations
        </h2>

        <div className="mt-4 flex flex-wrap gap-2">
          {(worker.skills || []).length > 0 ? (
            worker.skills.map((skill, index) => (
              <span
                key={index}
                className="rounded-lg bg-purple-50 px-3 py-2 text-sm font-medium text-[#54245E]"
              >
                {skill}
              </span>
            ))
          ) : (
            <p className="text-sm text-gray-500">
              No skills listed yet.
            </p>
          )}
        </div>
      </section>

      <section className={cardClass}>
        <h2 className="font-bold text-gray-900">
          Work History Overview
        </h2>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-blue-50 p-5">
            <p className="text-3xl font-bold text-blue-700">
              {worker.experience_years || "—"}
            </p>

            <p className="mt-2 text-sm text-blue-700">
              Years of self-declared experience
            </p>
          </div>

          <div className="rounded-xl bg-green-50 p-5">
            <p className="text-3xl font-bold text-green-700">
              {worker.confirmed_jobs ?? "—"}
            </p>

            <p className="mt-2 text-sm text-green-700">
              Customer-confirmed jobs (Demo)
            </p>
          </div>
        </div>

        <p className="mt-4 text-xs leading-5 text-gray-500">
          Self-declared experience and customer-confirmed
          jobs represent different types of work evidence.
          They should not be treated as equivalent.
        </p>
      </section>

      <section className={cardClass}>
        <h2 className="font-bold text-gray-900">
          Work Evidence
        </h2>

        <div className="mt-4 rounded-xl bg-gray-50 p-5">
          {worker.confirmed_jobs > 0 ? (
            <>
              <p className="font-semibold text-green-700">
                {worker.confirmed_jobs} customer-confirmed
                job(s) recorded
              </p>

              <p className="mt-2 text-sm text-gray-500">
                This count is retrieved from the KAAM database.
                Individual job records are not currently exposed
                through the public profile API.
              </p>
            </>
          ) : (
            <p className="text-sm text-gray-500">
              {worker.confirmed_jobs === 0
                ? "No customer-confirmed jobs recorded yet."
                : "Confirmed job count is unavailable."}
            </p>
          )}
        </div>

        <div className="mt-4 rounded-xl bg-amber-50 p-4 text-xs leading-5 text-amber-800">
          KAAM currently uses a demonstration verification
          workflow. Customer confirmations are simulated
          and do not constitute independently authenticated
          customer responses.
        </div>
      </section>

      <div className="rounded-xl bg-gray-100 p-4 text-center">
        <p className="text-xs leading-5 text-gray-500">
          This is a public professional identity profile.
          Private mobile numbers and payment information
          are not displayed.
        </p>
      </div>
    </div>
  );
}

export default function CustomerPage() {
  const navigate = useNavigate();

  const [workers, setWorkers] = useState([]);
  const [search, setSearch] = useState("");
  const [profession, setProfession] = useState("All Professions");
  const [location, setLocation] = useState("All Locations");

  const [selectedWorker, setSelectedWorker] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [voiceLanguage, setVoiceLanguage] = useState("en-IN");
  const [voiceProcessing, setVoiceProcessing] = useState(false);

  async function loadWorkers() {
    setLoading(true);
    setError("");

    try {
      const result = await api("/api/customers/workers");

      const list = Array.isArray(result) ? result : [];

      const enrichedWorkers = await Promise.all(
        list.map(async (worker) => {
          try {
            const profile = await api(
              `/api/public/workers/${encodeURIComponent(
                worker.kaam_id
              )}`
            );

            return {
              ...worker,
              ...profile,
            };
          } catch {
            return worker;
          }
        })
      );

      setWorkers(enrichedWorkers);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWorkers();
  }, []);

  const professions = useMemo(
    () => [
      "All Professions",
      ...new Set(
        workers
          .map((worker) => worker.profession)
          .filter(Boolean)
      ),
    ],
    [workers]
  );

  const locations = useMemo(
    () => [
      "All Locations",
      ...new Set(
        workers
          .map((worker) => worker.city)
          .filter(Boolean)
      ),
    ],
    [workers]
  );

  const filteredWorkers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return workers.filter((worker) => {
      const searchable = [
        worker.full_name,
        worker.kaam_id,
        worker.profession,
        worker.city,
        worker.locality,
        ...(worker.skills || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query ||
        query
          .split(/\s+/)
          .every((word) => searchable.includes(word));

      const matchesProfession =
        profession === "All Professions" ||
        worker.profession === profession;

      const matchesLocation =
        location === "All Locations" ||
        worker.city === location;

      return (
        matchesSearch &&
        matchesProfession &&
        matchesLocation
      );
    });
  }, [workers, search, profession, location]);

  function clearFilters() {
    setSearch("");
    setProfession("All Professions");
    setLocation("All Locations");
    setNotice("");
  }

  async function openWorkerProfile(worker) {
    setProfileLoading(true);
    setError("");

    try {
      const profile = await api(
        `/api/public/workers/${encodeURIComponent(
          worker.kaam_id
        )}`
      );

      setSelectedWorker({
        ...worker,
        ...profile,
      });

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setProfileLoading(false);
    }
  }

  function backToSearch() {
    setSelectedWorker(null);
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function fallbackVoiceSearch(transcript) {
    const spoken = String(transcript || "").trim();

    if (!spoken) return;

    const lower = spoken.toLowerCase();

    if (
      lower.includes("clear search") ||
      lower.includes("clear filters")
    ) {
      clearFilters();
      backToSearch();
      return;
    }

    if (
      lower.includes("go back") ||
      lower.includes("back to search")
    ) {
      backToSearch();
      return;
    }

    setSelectedWorker(null);
    setProfession("All Professions");
    setLocation("All Locations");

    const professionMatch = professions
      .filter((item) => item !== "All Professions")
      .find((item) =>
        lower.includes(item.toLowerCase())
      );

    const cityMatch = locations
      .filter((item) => item !== "All Locations")
      .find((item) =>
        lower.includes(item.toLowerCase())
      );

    if (professionMatch || cityMatch) {
      setSearch("");

      if (professionMatch) {
        setProfession(professionMatch);
      }

      if (cityMatch) {
        setLocation(cityMatch);
      }

      setNotice(
        `Searching for ${
          professionMatch || "professionals"
        }${cityMatch ? ` in ${cityMatch}` : ""}.`
      );
    } else {
      const cleaned = spoken
        .replace(
          /\b(find|show|search|for|me|a|an|the|please|in)\b/gi,
          " "
        )
        .replace(/\s+/g, " ")
        .trim();

      setSearch(cleaned || spoken);
      setNotice(`Searching for: ${cleaned || spoken}`);
    }
  }

  async function handleVoiceTranscript(transcript, metadata = {}) {
    const spoken = String(transcript || "").trim();
    if (!spoken || voiceProcessing) return;
    if (/^(go back|back to search|clear search|clear filters)[.!]?$/i.test(spoken)) {
      fallbackVoiceSearch(spoken);
      return;
    }
    setVoiceProcessing(true);
    setNotice("Understanding your voice search...");
    try {
      const response = await fetch(`${API_BASE}/api/voice/extract`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: spoken, flow: "customer", language: metadata.language || voiceLanguage }),
      });
      if (!response.ok) throw new Error("Voice request failed");
      const result = await response.json();
      if (result.intent === "clear_search") {
        clearFilters();
        backToSearch();
        return;
      }
      if (!result.ai_used) throw new Error("AI unavailable");
      if (result.intent !== "search_workers") {
        setNotice("Try asking for a profession and location.");
        return;
      }
      const data = result.extracted || {};
      const terms = [data.profession, data.city, data.locality].filter(Boolean);
      const query = terms.join(" ") || data.search_query || spoken;
      backToSearch();
      setProfession("All Professions");
      setLocation("All Locations");
      setSearch(query);
      setNotice(`AI search: ${query}. Results match profession and location; experience requirements are not separately filtered.`);
    } catch {
      fallbackVoiceSearch(spoken);
      setNotice("AI unavailable. Basic search applied; you can edit the search manually.");
    } finally {
      setVoiceProcessing(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f6fa]">
      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-7">
          <button
            onClick={backToSearch}
            className="flex items-center gap-3"
          >
            <div className="rounded-xl bg-[#54245E] p-2.5 text-white">
              <BriefcaseBusiness size={23} />
            </div>

            <span className="text-2xl font-bold text-[#54245E]">
              KAAM
            </span>
          </button>

          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#54245E]"
          >
            <ArrowLeft size={17} />
            Home
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-7 sm:py-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4">
          <div className="flex items-center gap-3">
            <Mic size={22} className="text-[#54245E]" />
            <div>
              <p className="text-sm font-semibold">KAAM Voice Search</p>
              <p className="text-xs text-gray-500">{voiceProcessing ? "Understanding your voice..." : "Choose your speaking language"}</p>
            </div>
          </div>
          <select aria-label="Voice language" value={voiceLanguage} disabled={voiceProcessing} onChange={(e) => setVoiceLanguage(e.target.value)} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm">
            <option value="en-IN">English</option>
            <option value="hi-IN">हिन्दी (Hindi)</option>
            <option value="kn-IN">ಕನ್ನಡ (Kannada)</option>
            <option value="te-IN">తెలుగు (Telugu)</option>
          </select>
        </div>

        {error && (
          <div className="mb-5 flex items-center justify-between gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            <span>{error}</span>

            <button
              onClick={() =>
                selectedWorker
                  ? openWorkerProfile(selectedWorker)
                  : loadWorkers()
              }
              className="font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {notice && (
          <div className="mb-5 flex items-center justify-between rounded-xl bg-purple-50 p-4 text-sm text-[#54245E]">
            {notice}

            <button
              onClick={() => setNotice("")}
              aria-label="Dismiss notification"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {profileLoading ? (
          <div className={`${cardClass} py-20 text-center`}>
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-[#54245E]" />

            <p className="mt-4 text-sm text-gray-500">
              Loading professional profile...
            </p>
          </div>
        ) : selectedWorker ? (
          <WorkerProfile
            worker={selectedWorker}
            onBack={backToSearch}
            onRefresh={() =>
              openWorkerProfile(selectedWorker)
            }
          />
        ) : (
          <div className="space-y-8">
            <section className="rounded-3xl bg-[#54245E] px-6 py-10 text-white sm:px-10 sm:py-14">
              <p className="text-sm font-medium text-purple-200">
                Welcome to KAAM
              </p>

              <h1 className="mt-3 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
                Find the right professional for your work.
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-purple-100 sm:text-base">
                Discover skilled workers, explore their
                professional identities and review their
                recorded work evidence before making your
                decision.
              </p>

              <div className="mt-6 flex items-center gap-3 rounded-xl bg-white/10 p-4">
                <Mic size={25} />

                <div>
                  <p className="font-semibold">
                    Search using your voice
                  </p>

                  <p className="mt-1 text-xs text-purple-100">
                    Tap the microphone and say
                    "Find an electrician in Bengaluru".
                  </p>
                </div>
              </div>
            </section>

            <section className={cardClass}>
              <div className="mb-5">
                <h2 className="text-lg font-bold text-gray-900">
                  Find Skilled Professionals
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Search by worker name, KAAM ID, profession,
                  skill, city or area.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-12">
                <div className="relative md:col-span-6">
                  <Search
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) =>
                      setSearch(e.target.value)
                    }
                    placeholder="Name, KAAM ID, profession or area..."
                    className={`${inputClass} pl-11`}
                  />
                </div>

                <div className="md:col-span-3">
                  <select
                    value={profession}
                    onChange={(e) =>
                      setProfession(e.target.value)
                    }
                    className={inputClass}
                  >
                    {professions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <select
                    value={location}
                    onChange={(e) =>
                      setLocation(e.target.value)
                    }
                    className={inputClass}
                  >
                    {locations.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={clearFilters}
                  className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 md:col-span-1"
                  aria-label="Clear filters"
                >
                  <X size={18} />

                  <span className="md:hidden">
                    Clear filters
                  </span>
                </button>
              </div>
            </section>

            <section className="grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <h3 className="font-semibold text-blue-800">
                  Self-Declared Experience
                </h3>

                <p className="mt-2 text-sm leading-6 text-blue-700">
                  Experience claimed by the worker.
                  Not independently verified.
                </p>
              </div>

              <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">
                <h3 className="font-semibold text-amber-800">
                  Worker-Reported Jobs
                </h3>

                <p className="mt-2 text-sm leading-6 text-amber-700">
                  Jobs submitted by workers that may be
                  awaiting customer confirmation.
                </p>
              </div>

              <div className="rounded-xl border border-green-100 bg-green-50 p-4">
                <h3 className="font-semibold text-green-800">
                  Customer-Confirmed Jobs
                </h3>

                <p className="mt-2 text-sm leading-6 text-green-700">
                  Jobs marked as confirmed through the
                  current demo verification workflow.
                </p>
              </div>
            </section>

            <section>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Available Professionals
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Explore registered KAAM workers.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {!loading && (
                    <span className="rounded-full bg-purple-50 px-3 py-2 text-sm font-semibold text-[#54245E]">
                      {filteredWorkers.length} Workers Found
                    </span>
                  )}

                  <button
                    onClick={loadWorkers}
                    disabled={loading}
                    className="rounded-xl border bg-white p-3 text-gray-600 disabled:opacity-50"
                    aria-label="Refresh workers"
                  >
                    <RefreshCw
                      size={18}
                      className={
                        loading ? "animate-spin" : ""
                      }
                    />
                  </button>
                </div>
              </div>

              {loading ? (
                <div className={`${cardClass} py-16 text-center`}>
                  <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-[#54245E]" />

                  <p className="mt-4 text-sm text-gray-500">
                    Loading registered workers...
                  </p>
                </div>
              ) : error && workers.length === 0 ? (
                <div className={`${cardClass} py-16 text-center`}>
                  <h3 className="font-semibold">
                    Unable to load workers
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Please check that the backend is running.
                  </p>

                  <button
                    onClick={loadWorkers}
                    className={`${buttonClass} mt-5`}
                  >
                    Try Again
                  </button>
                </div>
              ) : filteredWorkers.length === 0 ? (
                <div className={`${cardClass} py-16 text-center`}>
                  <Search
                    size={38}
                    className="mx-auto text-gray-300"
                  />

                  <h3 className="mt-4 font-semibold text-gray-800">
                    No workers found
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Try another name, profession, KAAM ID
                    or location.
                  </p>

                  <button
                    onClick={clearFilters}
                    className={`${buttonClass} mt-5`}
                  >
                    Clear Search
                  </button>
                </div>
              ) : (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {filteredWorkers.map((worker) => (
                    <WorkerCard
                      key={worker.kaam_id}
                      worker={worker}
                      onViewProfile={() =>
                        openWorkerProfile(worker)
                      }
                    />
                  ))}
                </div>
              )}
            </section>

            <footer className="border-t border-gray-200 pt-6 text-center">
              <p className="text-sm font-semibold text-[#54245E]">
                KAAM – Your Work Deserves an Identity
              </p>

              <p className="mt-2 text-xs text-gray-400">
                Explore professionals. Review their work
                evidence. Make informed decisions.
              </p>
            </footer>
          </div>
        )}
      </main>

      <FloatingVoiceButton
        onTranscript={handleVoiceTranscript}
        language={voiceLanguage}
      />
    </div>
  );
}