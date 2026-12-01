import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  PlusCircle,
  History,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  Mic,
  ChevronRight,
  CalendarDays,
  MapPin,
  IndianRupee,
  ArrowLeft,
  Save,
  ClipboardList,
  RefreshCw,
} from "lucide-react";

import FloatingVoiceButton from "../components/voice/FloatingVoiceButton";

const API_BASE = import.meta.env.DEV
  ? "http://localhost:8000"
  : "";

const SESSION_KEY = "kaam_worker_session";

async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      typeof data.detail === "string"
        ? data.detail
        : "Request failed. Please try again."
    );
  }

  return data;
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

const cardClass =
  "rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-sm";

const buttonClass =
  "rounded-xl bg-[#54245E] px-5 py-3 font-semibold text-white hover:bg-[#401847] disabled:opacity-50";

const inputClass =
  "w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#54245E] focus:ring-2 focus:ring-[#54245E]/10";

const statusLabels = {
  awaiting_customer_verification: "Awaiting Customer Verification",
  customer_confirmed: "Customer-Confirmed",
  verification_rejected: "Verification Rejected",
};

function StatusBadge({ status }) {
  const styles = {
    awaiting_customer_verification: "bg-amber-50 text-amber-700",
    customer_confirmed: "bg-green-50 text-green-700",
    verification_rejected: "bg-red-50 text-red-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${
        styles[status] || "bg-gray-100 text-gray-600"
      }`}
    >
      {statusLabels[status] || status}
    </span>
  );
}

function Sidebar({ active, onNavigate, onClose }) {
  const links = [
    {
      label: "Dashboard",
      icon: BriefcaseBusiness,
      path: "dashboard",
    },
    {
      label: "Add Completed Job",
      icon: PlusCircle,
      path: "add-job",
    },
    {
      label: "My Work History",
      icon: History,
      path: "history",
    },
    {
      label: "My Credibility",
      icon: ShieldCheck,
      path: "credibility",
    },
  ];

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-gray-200 bg-white">
      <div className="flex items-center gap-3 p-6">
        <div className="rounded-xl bg-[#54245E] p-2.5 text-white">
          <BriefcaseBusiness size={24} />
        </div>

        <span className="text-2xl font-bold text-[#54245E]">
          KAAM
        </span>

        <button
          onClick={onClose}
          className="ml-auto text-gray-500 md:hidden"
          aria-label="Close navigation"
        >
          <X size={21} />
        </button>
      </div>

      <div className="mt-5 flex-1 space-y-2 px-4">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Workspace
        </p>

        {links.map(({ label, icon: Icon, path }) => (
          <button
            key={path}
            onClick={() => {
              onNavigate(path);
              onClose?.();
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
              active === path
                ? "bg-[#54245E]/10 text-[#54245E]"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Icon size={19} />
            {label}
          </button>
        ))}
      </div>

      <div className="border-t border-gray-100 p-4">
        <button
          onClick={() => onNavigate("logout")}
          className="flex w-full items-center gap-3 px-4 py-3 text-sm text-gray-500 hover:text-red-600"
        >
          <LogOut size={19} />
          Log out
        </button>
      </div>
    </aside>
  );
}

function ActionCard({ icon: Icon, title, description, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`${cardClass} w-full text-left transition hover:border-[#54245E]/40 hover:shadow-md`}
    >
      <div className="flex items-center justify-between">
        <div className="rounded-xl bg-[#54245E]/10 p-3 text-[#54245E]">
          <Icon size={24} />
        </div>

        <ChevronRight size={20} className="text-gray-400" />
      </div>

      <h3 className="mt-5 font-bold text-gray-900">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-gray-500">
        {description}
      </p>
    </button>
  );
}

function CredibilityCircle({ credibility }) {
  const score = credibility?.score;
  const available = score !== null && score !== undefined;

  const progress = available
    ? Math.max(0, Math.min(100, Number(score)))
    : 0;

  const circumference = 2 * Math.PI * 48;

  return (
    <div className="relative mx-auto flex h-40 w-40 items-center justify-center">
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full -rotate-90"
      >
        <circle
          cx="60"
          cy="60"
          r="48"
          fill="none"
          stroke="#E9E5EC"
          strokeWidth="12"
        />

        {available && (
          <circle
            cx="60"
            cy="60"
            r="48"
            fill="none"
            stroke="#54245E"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={
              circumference * (1 - progress / 100)
            }
          />
        )}
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-[#54245E]">
          {available ? score : "N/A"}
        </span>

        <span className="text-xs text-gray-500">
          {available ? "out of 100" : "Not available"}
        </span>
      </div>
    </div>
  );
}

function JobCard({ job, onVerify }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
        <div className="min-w-0">
          <h3 className="font-semibold text-gray-900">
            {job.job_type}
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            {job.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <CalendarDays size={14} />
              {job.completed_on}
            </span>

            <span className="flex items-center gap-1">
              <MapPin size={14} />
              {job.location}
            </span>

            <span className="flex items-center gap-1">
              <IndianRupee size={14} />
              {job.payment_received} received
            </span>
          </div>
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <StatusBadge status={job.status} />

          <span className="text-xs text-gray-400">
            {job.job_id}
          </span>
        </div>
      </div>

      {job.status === "awaiting_customer_verification" &&
        onVerify && (
          <button
            onClick={() => onVerify(job)}
            className="mt-4 rounded-lg bg-[#54245E]/10 px-4 py-2 text-sm font-semibold text-[#54245E] hover:bg-[#54245E]/20"
          >
            Request Customer Verification
          </button>
        )}
    </div>
  );
}

function Dashboard({ worker, jobs, credibility, onNavigate }) {
  const profileFields = [
    worker.full_name,
    worker.phone,
    worker.profession,
    worker.skills?.length,
    worker.experience_years,
    worker.state,
    worker.city,
    worker.locality,
    worker.introduction,
  ];

  const completion = Math.round(
    (profileFields.filter(Boolean).length /
      profileFields.length) *
      100
  );

  return (
    <div className="space-y-7">
      <section className="grid gap-5 lg:grid-cols-2">
        <div className={cardClass}>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Welcome back, {worker.full_name}!
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your work and professional credibility.
          </p>

          <div className="mt-6">
            <h2 className="text-xl font-bold text-gray-900">
              {worker.full_name}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {worker.profession} · {worker.kaam_id}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              {worker.locality
                ? `${worker.locality}, `
                : ""}
              {worker.city}
            </p>

            <div className="mt-3 inline-flex rounded-lg bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-700">
              ★{" "}
              {credibility?.average_rating != null
                ? `${credibility.average_rating}/5`
                : "Not rated yet"}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <span
              className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                worker.mobile_verified
                  ? "bg-green-50 text-green-700"
                  : "bg-amber-50 text-amber-700"
              }`}
            >
              {worker.mobile_verified
                ? "Mobile Verified (Demo)"
                : "Mobile Not Verified"}
            </span>

            <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700">
              Identity{" "}
              {worker.identity_status === "verified"
                ? "Verified"
                : "Not Verified"}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {(worker.skills || []).map((skill, index) => (
              <span
                key={index}
                className="rounded-lg bg-purple-50 px-3 py-1 text-xs text-[#54245E]"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-6 border-t border-gray-100 pt-5">
            <div className="flex justify-between text-sm">
              <span>Profile completion</span>

              <span className="font-semibold text-[#54245E]">
                {completion}%
              </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-[#54245E]"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>
        </div>

        <div className={`${cardClass} text-center`}>
          <h2 className="text-lg font-bold">
            My Credibility
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Your evidence-based credibility overview
          </p>

          <div className="my-5">
            <CredibilityCircle credibility={credibility} />
          </div>

          <p className="text-sm font-medium text-[#54245E]">
            {credibility?.message ||
              "Credibility information unavailable"}
          </p>

          <button
            onClick={() => onNavigate("credibility")}
            className="mt-4 text-sm font-semibold text-[#54245E] hover:underline"
          >
            View Details
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          ["Total Jobs", jobs.length],
          [
            "Customer-Confirmed",
            jobs.filter(
              (job) => job.status === "customer_confirmed"
            ).length,
          ],
          [
            "Awaiting Verification",
            jobs.filter(
              (job) =>
                job.status === "awaiting_customer_verification"
            ).length,
          ],
        ].map(([label, value]) => (
          <div key={label} className={cardClass}>
            <p className="text-sm text-gray-500">{label}</p>

            <p className="mt-2 text-3xl font-bold text-[#54245E]">
              {value}
            </p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl bg-[#54245E] p-6 text-white shadow-md sm:p-8">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-white/15 p-4">
            <Mic size={32} />
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              Talk to KAAM
            </h2>

            <p className="mt-2 text-sm text-purple-100">
              Tap the floating microphone to navigate using your voice.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            "Add a job",
            "Show my work history",
            "Tell my credibility score",
            "Open dashboard",
          ].map((command) => (
            <span
              key={command}
              className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs"
            >
              "{command}"
            </span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-bold">
          Manage Your KAAM Identity
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <ActionCard
            icon={PlusCircle}
            title="Add a Completed Job"
            description="Record your completed work."
            onClick={() => onNavigate("add-job")}
          />

          <ActionCard
            icon={History}
            title="My Work History"
            description="Review jobs and verification statuses."
            onClick={() => onNavigate("history")}
          />

          <ActionCard
            icon={ShieldCheck}
            title="My Credibility"
            description="Understand your credibility score."
            onClick={() => onNavigate("credibility")}
          />
        </div>
      </section>

      <section className={cardClass}>
        <div className="flex items-center justify-between">
          <h2 className="font-bold">Recent Work</h2>

          <button
            onClick={() => onNavigate("history")}
            className="text-sm font-semibold text-[#54245E]"
          >
            View All
          </button>
        </div>

        {jobs.length === 0 ? (
          <div className="py-10 text-center">
            <ClipboardList
              size={36}
              className="mx-auto text-gray-300"
            />

            <p className="mt-3 text-sm text-gray-500">
              No completed jobs added yet.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {jobs.slice(0, 3).map((job) => (
              <JobCard key={job.job_id} job={job} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function AddJobForm({ worker, onSaved, onCancel, voiceData }) {
  const [form, setForm] = useState({
    job_type: "",
    description: "",
    customer_phone: "",
    location: "",
    completed_on: new Date().toLocaleDateString("en-CA"),
    payment_agreed: "",
    payment_received: "",
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
  if (!voiceData) return;

  const allowedFields = [
    "job_type",
    "description",
    "customer_phone",
    "location",
    "completed_on",
    "payment_agreed",
    "payment_received",
  ];

  setForm((previous) => {
    const updated = { ...previous };

    for (const field of allowedFields) {
      const value = voiceData[field];

      if (value !== undefined && value !== null && value !== "") {
        updated[field] = String(value);
      }
    }

    return updated;
  });

  setError("");
}, [voiceData]);

  function update(field, value) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");

    if (!/^[6-9]\d{9}$/.test(form.customer_phone)) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (form.customer_phone === worker.phone) {
      setError("Customer number cannot be your own number.");
      return;
    }

    if (
      !form.job_type.trim() ||
      !form.description.trim() ||
      !form.location.trim() ||
      !form.completed_on
    ) {
      setError("Please complete all required fields.");
      return;
    }

    const agreed = Number(form.payment_agreed);
    const received = Number(form.payment_received);

    if (
      form.payment_agreed === "" ||
      form.payment_received === "" ||
      !Number.isFinite(agreed) ||
      !Number.isFinite(received) ||
      agreed < 0 ||
      received < 0 ||
      received > agreed
    ) {
      setError("Please enter valid payment amounts.");
      return;
    }

    if (
      form.completed_on >
      new Date().toLocaleDateString("en-CA")
    ) {
      setError("Completion date cannot be in the future.");
      return;
    }

    setSaving(true);

    try {
      await api("/api/jobs", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          kaam_id: worker.kaam_id,
          job_type: form.job_type.trim(),
          description: form.description.trim(),
          location: form.location.trim(),
          payment_agreed: agreed,
          payment_received: received,
        }),
      });

      onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className={cardClass}>
      <h1 className="text-2xl font-bold">
        Add a Completed Job
      </h1>

      <p className="mt-2 text-sm text-gray-500">
        Record your completed work in your KAAM professional identity.
      </p>

      <form onSubmit={submit} className="mt-7 space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Job Type *
          </label>

          <select
            required
            value={form.job_type}
            onChange={(e) => update("job_type", e.target.value)}
            className={inputClass}
          >
            <option value="">Select job type</option>
            {form.job_type && ![
              "Electrical work", "Plumbing", "Carpentry", "Painting",
              "Mechanic work", "AC servicing", "Masonry", "Interior design", "Other"
            ].includes(form.job_type) && (
              <option value={form.job_type}>{form.job_type}</option>
            )}

            {[
              "Electrical work",
              "Plumbing",
              "Carpentry",
              "Painting",
              "Mechanic work",
              "AC servicing",
              "Masonry",
              "Interior design",
              "Other",
            ].map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Job Description *
          </label>

          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(e) =>
              update("description", e.target.value)
            }
            placeholder="Describe the work you completed"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Customer Mobile Number *
          </label>

          <input
            required
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={form.customer_phone}
            onChange={(e) =>
              update(
                "customer_phone",
                e.target.value.replace(/\D/g, "")
              )
            }
            placeholder="10-digit mobile number"
            className={inputClass}
          />

          <p className="mt-2 text-xs text-gray-500">
            Used for customer verification, not public display.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Job Location *
          </label>

          <input
            required
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
            placeholder="Area or locality"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Completion Date *
          </label>

          <input
            required
            type="date"
            max={new Date().toLocaleDateString("en-CA")}
            value={form.completed_on}
            onChange={(e) =>
              update("completed_on", e.target.value)
            }
            className={inputClass}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Agreed Payment (₹) *
            </label>

            <input
              required
              type="number"
              min="0"
              step="0.01"
              value={form.payment_agreed}
              onChange={(e) =>
                update("payment_agreed", e.target.value)
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Amount Received (₹) *
            </label>

            <input
              required
              type="number"
              min="0"
              step="0.01"
              value={form.payment_received}
              onChange={(e) =>
                update("payment_received", e.target.value)
              }
              className={inputClass}
            />
          </div>
        </div>

        <div className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          Your job will initially be marked as Awaiting Customer
          Verification.
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="rounded-xl border px-5 py-3 text-gray-600"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className={`${buttonClass} flex flex-1 items-center justify-center gap-2`}
          >
            <Save size={18} />

            {saving ? "Saving..." : "Save Completed Job"}
          </button>
        </div>
      </form>
    </section>
  );
}

function WorkHistory({ jobs, onNavigate, onVerify, onRefresh }) {
  const [filter, setFilter] = useState("all");

  const filters = [
    ["all", "All"],
    [
      "awaiting_customer_verification",
      "Awaiting Verification",
    ],
    ["customer_confirmed", "Customer-Confirmed"],
    ["verification_rejected", "Rejected"],
  ];

  const filtered =
    filter === "all"
      ? jobs
      : jobs.filter((job) => job.status === filter);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">
            My Work History
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            All your recorded completed jobs.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={onRefresh}
            className="rounded-xl border bg-white p-3"
            aria-label="Refresh work history"
          >
            <RefreshCw size={18} />
          </button>

          <button
            onClick={() => onNavigate("add-job")}
            className={buttonClass}
          >
            + Add Job
          </button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {filters.map(([value, label]) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium ${
              filter === value
                ? "border-[#54245E] bg-[#54245E] text-white"
                : "border-gray-200 bg-white text-gray-600"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className={`${cardClass} py-16 text-center`}>
          <History
            size={40}
            className="mx-auto text-gray-300"
          />

          <h3 className="mt-4 font-semibold">
            No matching jobs
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Your recorded work will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((job) => (
            <JobCard
              key={job.job_id}
              job={job}
              onVerify={onVerify}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function CredibilityPage({ credibility, onNavigate }) {
  const criteria = [
    {
      title: "Customer-confirmed completed jobs",
      points: 50,
      description: "Completed jobs confirmed by customers.",
    },
    {
      title: "Unique verified customers",
      points: 20,
      description: "Work confirmed by different customers.",
    },
    {
      title: "Customer work-quality ratings",
      points: 30,
      description: "Ratings submitted for confirmed work.",
    },
  ];

  return (
    <section className="space-y-6">
      <button
        onClick={() => onNavigate("dashboard")}
        className="flex items-center gap-2 text-sm font-medium text-[#54245E]"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </button>

      <h1 className="text-2xl font-bold">
        My Credibility
      </h1>

      <div className={`${cardClass} text-center`}>
        <CredibilityCircle credibility={credibility} />

        <p className="mt-4 font-semibold text-[#54245E]">
          {credibility?.message ||
            "Credibility information unavailable"}
        </p>

        <p className="mt-2 text-sm text-gray-500">
          This is a provisional demonstration score based on recorded
          verification evidence.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          [
            "Confirmed Jobs",
            credibility?.confirmed_jobs ?? "—",
          ],
          [
            "Unique Customers",
            credibility?.unique_customers ?? "—",
          ],
          [
            "Average Rating",
            credibility?.average_rating != null
              ? `${credibility.average_rating}/5`
              : "Not rated",
          ],
        ].map(([label, value]) => (
          <div key={label} className={cardClass}>
            <p className="text-sm text-gray-500">{label}</p>

            <p className="mt-2 text-2xl font-bold text-[#54245E]">
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className={cardClass}>
        <h2 className="text-lg font-bold">
          Credibility Score Breakdown
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Maximum contribution of each scoring criterion.
        </p>

        <div className="mt-7 space-y-7">
          {criteria.map((item) => (
            <div key={item.title}>
              <div className="flex justify-between gap-4">
                <div>
                  <h3 className="text-sm font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {item.description}
                  </p>
                </div>

                <span className="font-bold text-[#54245E]">
                  {item.points}%
                </span>
              </div>

              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-[#54245E]"
                  style={{ width: `${item.points}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-7 flex justify-between border-t pt-5 font-bold">
          <span>Total Credibility Weight</span>
          <span className="text-[#54245E]">100%</span>
        </div>
      </div>
    </section>
  );
}

function VerificationModal({ job, onClose, onCompleted }) {
  const [verification, setVerification] = useState(null);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function initiate() {
    setLoading(true);
    setError("");

    try {
      const result = await api(
        `/api/jobs/${encodeURIComponent(job.job_id)}/verification/initiate`,
        { method: "POST" }
      );

      setVerification(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function respond(decision) {
    if (!/^\d{6}$/.test(otp)) {
      setError("Enter the six-digit demo OTP.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await api(
        `/api/customer-verifications/${encodeURIComponent(
          verification.token
        )}/respond`,
        {
          method: "POST",
          body: JSON.stringify({
            otp,
            decision,
          }),
        }
      );

      onCompleted();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">
            Customer Verification
          </h2>

          <button
            onClick={onClose}
            disabled={loading}
            aria-label="Close verification"
          >
            <X size={22} />
          </button>
        </div>

        <p className="mt-3 text-sm font-medium">
          {job.job_type}
        </p>

        <p className="mt-1 text-xs text-gray-500">
          {job.job_id}
        </p>

        <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          Demo verification only. No SMS or phone call is sent.
          This simulates the customer response and is not independent
          proof of customer identity.
        </div>

        {!verification ? (
          <button
            onClick={initiate}
            disabled={loading}
            className={`${buttonClass} mt-5 w-full`}
          >
            {loading
              ? "Creating..."
              : "Generate Demo Verification"}
          </button>
        ) : (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl bg-purple-50 p-4">
              <p className="text-sm text-gray-600">
                Demo customer OTP
              </p>

              <p className="mt-1 text-2xl font-bold tracking-widest text-[#54245E]">
                {verification.demo_otp}
              </p>
            </div>

            <input
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              inputMode="numeric"
              maxLength={6}
              placeholder="Enter customer demo OTP"
              className={inputClass}
            />

            <div className="grid grid-cols-2 gap-3">
              <button
                disabled={loading}
                onClick={() => respond("reject")}
                className="rounded-xl bg-red-50 px-4 py-3 font-semibold text-red-700 disabled:opacity-50"
              >
                Reject Job
              </button>

              <button
                disabled={loading}
                onClick={() => respond("confirm")}
                className="rounded-xl bg-green-600 px-4 py-3 font-semibold text-white disabled:opacity-50"
              >
                Confirm Job
              </button>
            </div>
          </div>
        )}

        {error && (
          <p className="mt-4 text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

export default function WorkerPage() {
  const navigate = useNavigate();

  const [session] = useState(getSession);
  const [worker, setWorker] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [credibility, setCredibility] = useState(null);

  const [active, setActive] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [verificationJob, setVerificationJob] = useState(null);
  const [voiceJobData, setVoiceJobData] = useState(null);
const [voiceLanguage, setVoiceLanguage] = useState("en-IN");
const [voiceProcessing, setVoiceProcessing] = useState(false);
  const voiceRequest = useRef(null);

  async function refreshData(kaamId) {
    const id = encodeURIComponent(kaamId);

    const [jobData, credibilityData] = await Promise.all([
      api(`/api/jobs/me?kaam_id=${id}`),
      api(`/api/workers/me/credibility?kaam_id=${id}`),
    ]);

    setJobs(
      Array.isArray(jobData)
        ? [...jobData].sort((a, b) =>
            String(b.completed_on).localeCompare(
              String(a.completed_on)
            )
          )
        : []
    );

    setCredibility(credibilityData);
  }

  async function loadDashboard() {
    if (!session?.phone) {
      navigate("/worker/welcome", { replace: true });
      return;
    }

    setLoading(true);
    setError("");

    try {
      const profile = await api(
        `/api/workers/me?phone=${encodeURIComponent(session.phone)}`
      );

      if (!profile.kaam_id) {
        throw new Error("Worker profile not found.");
      }

      setWorker(profile);

      await refreshData(profile.kaam_id);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  function go(page) {
    voiceRequest.current?.abort();
    voiceRequest.current = null;
    setVoiceProcessing(false);
    if (page !== "add-job") setVoiceJobData(null);
    if (page === "logout") {
      localStorage.removeItem(SESSION_KEY);
      navigate("/", { replace: true });
      return;
    }

    setActive(page);
    setMenuOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function refresh() {
    if (!worker?.kaam_id) return;

    try {
      setError("");
      await refreshData(worker.kaam_id);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleJobSaved() {
    setNotice("Completed job saved successfully.");
    go("history");
    await refresh();
  }

  async function handleVerificationCompleted() {
    setVerificationJob(null);
    setNotice("Demo customer response recorded successfully.");
    await refresh();
  }

  async function handleVoiceTranscript(transcript, metadata = {}) {
    const text = String(transcript || "").trim();
    if (!text || voiceRequest.current) return;
    const controller = new AbortController();
    voiceRequest.current = controller;
    setVoiceProcessing(true);
    setNotice("Processing your voice input...");
    const flow = active === "add-job" ? "job" : "navigation";
    try {
      const result = await api("/api/voice/extract", {
        method: "POST",
        signal: controller.signal,
        body: JSON.stringify({ transcript: text, flow,
          language: metadata.language || voiceLanguage }),
      });
      if (controller.signal.aborted) return;
      if (flow === "job") {
        setVoiceJobData({ ...result.extracted });
        setNotice(result.ai_used
          ? "Review the AI-filled details and complete missing fields before saving."
          : result.message);
        return;
      }
      let intent = result.intent;
      if (intent === "unknown") {
        const lower = text.toLowerCase();
        if (lower.includes("add") && (lower.includes("job") || lower.includes("work"))) intent = "add_job";
        else if (lower.includes("history") || lower.includes("my jobs")) intent = "work_history";
        else if (lower.includes("credibility") || lower.includes("score")) intent = "credibility";
        else if (lower.includes("dashboard") || lower.includes("home")) intent = "dashboard";
      }
      switch (intent) {
        case "add_job":
          setVoiceJobData(null);
          go("add-job");
          setNotice("Describe your completed work using the microphone.");
          break;
        case "work_history":
          go("history");
          setNotice("Opening your work history.");
          break;
        case "credibility": {
          go("credibility");
          const message = credibility?.score != null
            ? `Your credibility score is ${credibility.score} out of 100.`
            : "Your credibility score is not available yet.";
          setNotice(message);
          if ("speechSynthesis" in window) {
            const speech = new SpeechSynthesisUtterance(message);
            speech.lang = "en-IN";
            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(speech);
          }
          break;
        }
        case "dashboard":
          go("dashboard");
          setNotice("Opening your dashboard.");
          break;
        default:
          setNotice("Try saying: Add a job, Show my work history, or Tell my credibility score.");
      }
    } catch {
      if (!controller.signal.aborted) setNotice("Voice processing failed. Please try again or use manual input.");
    } finally {
      if (voiceRequest.current === controller) {
        voiceRequest.current = null;
        setVoiceProcessing(false);
      }
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#f8f6fa]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-[#54245E]" />

        <p className="mt-4 text-sm text-gray-500">
          Loading your KAAM identity...
        </p>
      </div>
    );
  }

  if (!worker) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8f6fa] p-5">
        <div className={`${cardClass} w-full max-w-md text-center`}>
          <h2 className="text-xl font-bold">
            Unable to load profile
          </h2>

          <p className="mt-3 text-sm text-red-600">
            {error || "Please log in again."}
          </p>

          <button
            onClick={loadDashboard}
            className={`${buttonClass} mt-5 w-full`}
          >
            Try Again
          </button>

          <button
            onClick={() => {
              localStorage.removeItem(SESSION_KEY);
              navigate("/worker/welcome", { replace: true });
            }}
            className="mt-4 text-sm font-medium text-[#54245E]"
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f6fa]">
      <div className="flex min-h-screen">
        <div className="hidden md:block">
          <Sidebar active={active} onNavigate={go} />
        </div>

        {menuOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            <Sidebar
              active={active}
              onNavigate={go}
              onClose={() => setMenuOpen(false)}
            />

            <button
              onClick={() => setMenuOpen(false)}
              className="flex-1 bg-black/40"
              aria-label="Close menu"
            />
          </div>
        )}

        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b bg-white px-4 py-3 md:hidden">
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>

            <span className="text-xl font-bold text-[#54245E]">
              KAAM
            </span>

            <span className="w-6" />
          </header>

          <div className="mx-auto max-w-7xl space-y-7 px-4 py-6 sm:px-7 sm:py-8 lg:px-10">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4">
              <div className="flex items-center gap-3">
                <Mic size={22} className="text-[#54245E]" />
                <div>
                  <p className="text-sm font-semibold">KAAM Voice Assistant</p>
                  <p className="text-xs text-gray-500">{voiceProcessing ? "Understanding your voice..." : "Speak in your preferred language"}</p>
                </div>
              </div>
              <select aria-label="Voice language" value={voiceLanguage}
                disabled={voiceProcessing} onChange={(e) => setVoiceLanguage(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm">
                <option value="en-IN">English</option>
                <option value="hi-IN">हिन्दी</option>
                <option value="kn-IN">ಕನ್ನಡ</option>
                <option value="te-IN">తెలుగు</option>
              </select>
              <p className="w-full text-xs text-gray-500">Voice transcripts may be sent to Gemini for processing. Avoid sharing sensitive information; enter customer phone numbers manually.</p>
            </div>
            {error && (
              <div className="flex items-center justify-between gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                {error}

                <button
                  onClick={refresh}
                  className="font-semibold underline"
                >
                  Retry
                </button>
              </div>
            )}

            {notice && (
              <div className="flex items-center justify-between gap-3 rounded-xl bg-purple-50 p-4 text-sm text-[#54245E]">
                {notice}

                <button
                  onClick={() => setNotice("")}
                  aria-label="Dismiss notification"
                >
                  <X size={18} />
                </button>
              </div>
            )}

            {active === "dashboard" && (
              <Dashboard
                worker={worker}
                jobs={jobs}
                credibility={credibility}
                onNavigate={go}
              />
            )}

            {active === "add-job" && (
              <AddJobForm
  worker={worker}
  voiceData={voiceJobData}
  onSaved={() => {
    setVoiceJobData(null);
    return handleJobSaved();
  }}
  onCancel={() => {
    setVoiceJobData(null);
    go("dashboard");
  }}
/>
            )}

            {active === "history" && (
              <WorkHistory
                jobs={jobs}
                onNavigate={go}
                onVerify={setVerificationJob}
                onRefresh={refresh}
              />
            )}

            {active === "credibility" && (
              <CredibilityPage
                credibility={credibility}
                onNavigate={go}
              />
            )}

            <footer className="pb-6 text-center text-xs text-gray-400">
              KAAM © 2026 · Your Work Deserves an Identity
            </footer>
          </div>
        </main>
      </div>

      {verificationJob && (
        <VerificationModal
          job={verificationJob}
          onClose={() => setVerificationJob(null)}
          onCompleted={handleVerificationCompleted}
        />
      )}

      <FloatingVoiceButton
        onTranscript={handleVoiceTranscript}
        language={voiceLanguage}
      />
    </div>
  );
}