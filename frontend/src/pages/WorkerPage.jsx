
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  ShieldCheck,
  Mic,
  PlusCircle,
  History,
  LogOut,
  ChevronRight,
  CalendarDays,
  MapPin,
  IndianRupee,
  Menu,
  X,
  ArrowLeft,
  Save,
  ClipboardList,
} from "lucide-react";

import FloatingVoiceButton from "../components/voice/FloatingVoiceButton";

const STORAGE_KEY = "kaam_worker_jobs";

// Temporary worker data. Backend integration will replace this.
const worker = {
  name: "Ramesh Kumar",
  kaamId: "KAAM-2026-00125",
  profession: "Electrician",
  identityStatus: "Pending",
  profileCompletion: 80,
  customerRating: 4.5,
};

const emptyJob = {
  title: "",
  description: "",
  customerMobile: "",
  location: "",
  date: new Date().toISOString().split("T")[0],
  agreedPayment: "",
  receivedPayment: "",
};

function loadJobs() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

// Sidebar
function Sidebar({ active, onNavigate, onClose }) {
  const links = [
    { label: "Dashboard", icon: BriefcaseBusiness, path: "dashboard" },
    { label: "Add Completed Job", icon: PlusCircle, path: "add-job" },
    { label: "My Work History", icon: History, path: "history" },
    { label: "My Credibility", icon: ShieldCheck, path: "credibility" },
  ];

  return (
    <aside className="w-64 shrink-0 bg-white border-r border-gray-200 min-h-screen flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-[#54245E] text-white p-2.5 rounded-xl">
          <BriefcaseBusiness size={24} />
        </div>

        <span className="text-2xl font-bold text-[#54245E]">KAAM</span>

        <button
          onClick={onClose}
          className="ml-auto md:hidden text-gray-500"
          aria-label="Close navigation"
        >
          <X size={21} />
        </button>
      </div>

      <div className="px-4 mt-5 space-y-2 flex-1">
        <p className="px-3 mb-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Workspace
        </p>

        {links.map(({ label, icon: Icon, path }) => (
          <button
            key={path}
            onClick={() => {
              onNavigate(path);
              onClose?.();
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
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

      <div className="p-4 border-t border-gray-100">
        <button
          onClick={() => {
            localStorage.removeItem("kaam_worker_session");
            onNavigate("logout");
          }}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-500 hover:text-red-600"
        >
          <LogOut size={19} />
          Log out
        </button>
      </div>
    </aside>
  );
}

// Job verification badge
function StatusBadge({ status }) {
  const styles = {
    "Customer-Confirmed": "bg-green-50 text-green-700",
    "Awaiting Customer Verification": "bg-amber-50 text-amber-700",
    "Verification Rejected": "bg-red-50 text-red-700",
    "Disputed – Verification Pending": "bg-orange-50 text-orange-700",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
        styles[status] || "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}

// Reusable action card
function ActionCard({ icon: Icon, title, description, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group w-full rounded-2xl border border-gray-200 bg-white p-5 text-left shadow-sm transition hover:border-[#54245E]/40 hover:shadow-md sm:p-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#54245E]/10 text-[#54245E]">
          <Icon size={24} />
        </div>

        <ChevronRight
          size={20}
          className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#54245E]"
        />
      </div>

      <h3 className="mt-5 font-bold text-gray-900">{title}</h3>

      <p className="mt-2 text-sm leading-6 text-gray-500">
        {description}
      </p>
    </button>
  );
}

// Add completed job form
function AddJobForm({ onSave, onCancel }) {
  const [form, setForm] = useState(emptyJob);
  const [error, setError] = useState("");

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const submit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.customerMobile.trim() ||
      !form.location.trim() ||
      !form.date ||
      form.agreedPayment === "" ||
      form.receivedPayment === ""
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.customerMobile.trim())) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    const agreed = Number(form.agreedPayment);
    const received = Number(form.receivedPayment);

    if (
      !Number.isFinite(agreed) ||
      !Number.isFinite(received) ||
      agreed < 0 ||
      received < 0
    ) {
      setError("Enter valid payment amounts.");
      return;
    }

    if (received > agreed) {
      setError("Amount received cannot exceed agreed payment.");
      return;
    }

    if (form.date > new Date().toISOString().split("T")[0]) {
      setError("Completion date cannot be in the future.");
      return;
    }

    const job = {
      ...form,
      id: `JOB-${Date.now()}`,
      title: form.title.trim(),
      description: form.description.trim(),
      location: form.location.trim(),
      agreedPayment: agreed,
      receivedPayment: received,
      status: "Awaiting Customer Verification",
      createdAt: new Date().toISOString(),
    };

    onSave(job);
  };

  const inputClass =
    "w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#54245E] focus:ring-2 focus:ring-[#54245E]/10";

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
      <div className="mb-7">
        <h2 className="text-xl font-bold text-gray-900">
          Add a Completed Job
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Enter the details of work you have completed. Your submission
          will initially be marked as awaiting customer verification.
        </p>
      </div>

      <form onSubmit={submit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Job Type *
          </label>
          <select
            required
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
            className={inputClass}
          >
            <option value="">Select job type</option>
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
            rows={3}
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            placeholder="Describe the work you completed..."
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
            value={form.customerMobile}
            onChange={(e) =>
              updateField(
                "customerMobile",
                e.target.value.replace(/\D/g, "")
              )
            }
            placeholder="10-digit mobile number"
            className={inputClass}
          />
          <p className="mt-1 text-xs text-gray-400">
            This number is for private verification and must not be publicly displayed.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Job Location *
          </label>
          <input
            required
            value={form.location}
            onChange={(e) => updateField("location", e.target.value)}
            placeholder="Enter area or locality"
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
            max={new Date().toISOString().split("T")[0]}
            value={form.date}
            onChange={(e) => updateField("date", e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Agreed Payment (₹) *
            </label>
            <input
              required
              type="number"
              min="0"
              step="0.01"
              value={form.agreedPayment}
              onChange={(e) => updateField("agreedPayment", e.target.value)}
              placeholder="0.00"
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
              value={form.receivedPayment}
              onChange={(e) => updateField("receivedPayment", e.target.value)}
              placeholder="0.00"
              className={inputClass}
            />
          </div>
        </div>

        <div className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          Your job will be saved as Awaiting Customer Verification.
          It will not count as a customer-confirmed job until the customer
          independently confirms it.
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onCancel}
            className="w-full rounded-xl border border-gray-300 px-5 py-3 font-medium text-gray-600 hover:bg-gray-50 sm:w-auto"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#54245E] px-6 py-3 font-semibold text-white hover:bg-[#401847] sm:flex-1"
          >
            <Save size={18} />
            Save Completed Job
          </button>
        </div>
      </form>
    </section>
  );
}

// Dashboard
function Dashboard({ jobs, onNavigate }) {
  const recentJobs = jobs.slice(0, 3);

  return (
    <div className="space-y-7">

      {/* Combined Profile and Credibility Section */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">

        {/* Worker Profile */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Welcome back, {worker.name}!
          </h1>
          

          <p className="mt-2 text-sm text-gray-500">
            Manage your work and professional credibility.
          </p>

          <div className="mt-6">
            <p className="font-bold text-gray-900">{worker.name}</p>
            <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-sm font-semibold text-amber-700">
            <span>★</span>
              {worker.customerRating !== null
                ? `${worker.customerRating}/5`
                : "Not rated yet"}
            </span>
            <p className="mt-1 text-sm text-gray-500">
              {worker.profession} · {worker.kaamId}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
              Mobile Verified
            </span>

            <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700">
              Identity {worker.identityStatus}
            </span>
          </div>

          <div className="mt-6 border-t border-gray-100 pt-5">
            <div className="flex justify-between text-sm">
              <span className="font-medium text-gray-700">
                Profile completion
              </span>
              <span className="font-semibold text-[#54245E]">
                {worker.profileCompletion}%
              </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-[#54245E]"
                style={{ width: `${worker.profileCompletion}%` }}
              />
            </div>
          </div>
        </div>

        {/* Credibility Donut Chart */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="text-lg font-bold text-gray-900">
            My Credibility
          </h2>

          <p className="mt-1 text-sm text-gray-500 text-center">
            Your evidence-based credibility overview
          </p>

          <div className="relative mt-5 flex h-40 w-40 items-center justify-center">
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
                strokeWidth="16"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-gray-400">
                N/A
              </span>
              <span className="text-xs text-gray-500">
                Not available
              </span>
            </div>
          </div>

          <p className="mt-3 text-center text-sm font-semibold text-amber-700">
            Insufficient verified work history
          </p>

          <p className="mt-2 max-w-xs text-center text-xs leading-5 text-gray-500">
            Your credibility score will appear once sufficient customer-
            verified work history is available.
          </p>

          <button
            onClick={() => onNavigate("credibility")}
            className="mt-4 text-sm font-semibold text-[#54245E] hover:underline"
          >
            View Details
          </button>
        </div>

      </section>

      {/* Talk to KAAM */}
      <section>
        <button
          className="w-full rounded-2xl bg-[#54245E] p-6 text-left text-white shadow-md transition hover:bg-[#401847] sm:p-8"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white/15">
              <Mic size={32} />
            </div>

            <div>
              <p className="text-xl font-bold sm:text-2xl">
                Talk to KAAM
              </p>
              <p className="mt-2 text-sm leading-6 text-purple-100">
                Manage your profile and work history using your voice.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {[
              "Add a job",
              "Show my work history",
              "Update my profile",
              "Tell my credibility score",
            ].map((command) => (
              <span
                key={command}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-purple-100"
              >
                "{command}"
              </span>
            ))}
          </div>
        </button>
      </section>

      {/* Manage Your KAAM Identity */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-900">
            Manage Your KAAM Identity
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Choose an action or use the voice assistant.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <ActionCard
            icon={PlusCircle}
            title="Add a Completed Job"
            description="Record your completed work and submit it for customer verification."
            onClick={() => onNavigate("add-job")}
          />

          <ActionCard
            icon={History}
            title="My Work History"
            description="Review completed jobs, verification statuses and customer feedback."
            onClick={() => onNavigate("history")}
          />

          <ActionCard
            icon={ShieldCheck}
            title="My Credibility"
            description="Understand your credibility score and its evidence-based breakdown."
            onClick={() => onNavigate("credibility")}
          />
        </div>
      </section>

      {/* Recent Work */}
      <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-bold text-gray-900">Recent Work</h2>
            <p className="mt-1 text-xs text-gray-500">
              Your recently submitted jobs.
            </p>
          </div>

          <button
            onClick={() => onNavigate("history")}
            className="flex shrink-0 items-center gap-1 text-sm font-semibold text-[#54245E] hover:underline"
          >
            View All
            <ChevronRight size={17} />
          </button>
        </div>

        {recentJobs.length === 0 ? (
          <div className="py-10 text-center">
            <ClipboardList className="mx-auto text-gray-300" size={35} />
            <p className="mt-3 text-sm font-medium text-gray-700">
              No completed jobs added yet.
            </p>
            <p className="mt-1 text-xs text-gray-400">
              Your submitted work will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {recentJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// Reusable job card
function JobCard({ job }) {
  return (
    <div className="w-full rounded-xl border border-gray-100 p-4 text-left">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h3 className="font-semibold text-gray-900">{job.title}</h3>

          <p className="mt-1 text-xs text-gray-500 line-clamp-2">
            {job.description}
          </p>

          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <CalendarDays size={14} />
              {job.date}
            </span>

            <span className="flex items-center gap-1">
              <MapPin size={14} />
              {job.location}
            </span>

            <span className="flex items-center gap-1">
              <IndianRupee size={14} />
              {job.receivedPayment} received
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 sm:flex-col sm:items-end">
          <StatusBadge status={job.status} />
          <span className="text-xs text-gray-400">{job.id}</span>
        </div>
      </div>
    </div>
  );
}

// Work history
function WorkHistory({ jobs, onNavigate }) {
  const [filter, setFilter] = useState("All");

  const filters = [
    "All",
    "Awaiting Customer Verification",
    "Customer-Confirmed",
    "Verification Rejected",
    "Disputed – Verification Pending",
  ];

  const filteredJobs =
    filter === "All"
      ? jobs
      : jobs.filter((job) => job.status === filter);

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            My Work History
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            All your submitted completed jobs.
          </p>
        </div>

        <button
          onClick={() => onNavigate("add-job")}
          className="flex items-center gap-2 rounded-xl bg-[#54245E] px-4 py-3 text-sm font-semibold text-white"
        >
          <PlusCircle size={18} />
          Add Job
        </button>
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {filters.map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition ${
              filter === item
                ? "border-[#54245E] bg-[#54245E] text-white"
                : "border-gray-200 bg-white text-gray-600 hover:border-[#54245E]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {filteredJobs.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white py-16 text-center">
          <History className="mx-auto text-gray-300" size={40} />
          <h3 className="mt-4 font-semibold text-gray-800">
            {jobs.length === 0 ? "No work history yet" : "No matching jobs"}
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            {jobs.length === 0
              ? "Add your first completed job to build your work history."
              : "Try selecting another verification status."}
          </p>

          {jobs.length === 0 && (
            <button
              onClick={() => onNavigate("add-job")}
              className="mt-5 rounded-xl bg-[#54245E] px-5 py-3 text-sm font-semibold text-white"
            >
              Add Your First Job
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </section>
  );
}

// Main worker page
export default function WorkerPage() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("dashboard");
  const [jobs, setJobs] = useState(loadJobs);

  // Persist jobs locally for this prototype.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
  }, [jobs]);

  const go = (page) => {
    if (page === "logout") {
      navigate("/");
      return;
    }

    setActive(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const saveJob = (job) => {
    setJobs((previous) => [job, ...previous]);
    setActive("history");
  };

  return (
    <div className="min-h-screen bg-[#f8f6fa]">
      <div className="flex min-h-screen">

        {/* Desktop sidebar */}
        <div className="hidden md:block">
          <Sidebar active={active} onNavigate={go} />
        </div>

        {/* Mobile sidebar */}
        {menuOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            <div className="relative z-10">
              <Sidebar
                active={active}
                onNavigate={go}
                onClose={() => setMenuOpen(false)}
              />
            </div>

            <button
              onClick={() => setMenuOpen(false)}
              className="flex-1 bg-black/40"
              aria-label="Close menu"
            />
          </div>
        )}

        <main className="min-w-0 flex-1">

          {/* Compact mobile navigation */}
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 md:hidden">
            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>

            <span className="text-xl font-bold text-[#54245E]">
              KAAM
            </span>

            <span className="w-10" />
          </header>

          {/* Main content */}
          <div className="mx-auto max-w-7xl space-y-7 px-4 py-6 sm:px-7 sm:py-8 lg:px-10">

            {active === "dashboard" && (
              <Dashboard jobs={jobs} onNavigate={go} />
            )}

            {active === "add-job" && (
              <div className="space-y-5">
                <button
                  onClick={() => go("dashboard")}
                  className="flex items-center gap-2 text-sm font-medium text-[#54245E] hover:underline"
                >
                  <ArrowLeft size={18} />
                  Back to Dashboard
                </button>

                <AddJobForm
                  onSave={saveJob}
                  onCancel={() => go("dashboard")}
                />
              </div>
            )}

            {active === "history" && (
              <WorkHistory jobs={jobs} onNavigate={go} />
            )}

            
        {active === "credibility" && (
  <section className="space-y-6">

    <button
      onClick={() => go("dashboard")}
      className="flex items-center gap-2 text-sm font-medium text-[#54245E] hover:underline"
    >
      <ArrowLeft size={18} />
      Back to Dashboard
    </button>

    <div>
      <h1 className="text-2xl font-bold text-gray-900">
        My Credibility
      </h1>
      <p className="mt-2 text-sm text-gray-500">
        Understand how your professional credibility is evaluated.
      </p>
    </div>

    {/* Credibility status */}
    <div className="rounded-2xl border border-purple-100 bg-purple-50 p-5">
      <div className="flex items-center gap-3">
        <ShieldCheck className="text-[#54245E]" size={26} />
        <h2 className="font-bold text-[#54245E]">
          Insufficient verified work history
        </h2>
      </div>

      <p className="mt-3 text-sm leading-6 text-gray-600">
        Your credibility score will be displayed when sufficient
        verified information is available. Unverified jobs will
        not be treated as customer-confirmed work.
      </p>
    </div>

    {/* Credibility breakdown */}
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">

      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-900">
          Credibility Score Breakdown
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Maximum contribution of each criterion to your
          overall credibility score.
        </p>
      </div>

      {[
        {
          title: "Customer-confirmed completed jobs",
          points: 35,
          description: "Jobs independently confirmed by customers."
        },
        {
          title: "Worker/customer payment agreement",
          points: 25,
          description: "Consistency between agreed and reported payments."
        },
        {
          title: "Unique verified customers",
          points: 15,
          description: "Work verified by different genuine customers."
        },
        {
          title: "Authenticity and duplicate-prevention checks",
          points: 15,
          description: "Checks to identify duplicate or suspicious submissions."
        },
        {
          title: "Customer work-quality ratings",
          points: 10,
          description: "Feedback and ratings provided by customers."
        }
      ].map((item) => (
        <div key={item.title} className="mb-7 last:mb-0">

          <div className="mb-2 flex items-start justify-between gap-3">

            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-gray-800">
                {item.title}
              </h3>

              <p className="mt-1 text-xs leading-5 text-gray-500">
                {item.description}
              </p>
            </div>

            <span className="shrink-0 text-sm font-bold text-[#54245E]">
              {item.points}%
            </span>

          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-[#54245E]"
              style={{ width: `${item.points}%` }}
            />
          </div>

        </div>
      ))}

      {/* Total */}
      <div className="mt-8 flex items-center justify-between border-t border-gray-200 pt-5">
        <span className="font-bold text-gray-900">
          Total Credibility Weight
        </span>

        <span className="text-lg font-bold text-[#54245E]">
          100%
        </span>
      </div>

    </div>

  </section>
        )}


            {active === "assistant" && (
              <section className="rounded-2xl border border-gray-200 bg-white p-6">
                <button
                  onClick={() => go("dashboard")}
                  className="mb-6 flex items-center gap-2 text-sm font-medium text-[#54245E]"
                >
                  <ArrowLeft size={18} />
                  Back to Dashboard
                </button>

                <div className="text-center py-10">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#54245E]/10 text-[#54245E]">
                    <Mic size={36} />
                  </div>
                  <h2 className="mt-5 text-2xl font-bold text-gray-900">
                    Talk to KAAM
                  </h2>
                  <p className="mt-3 text-sm text-gray-500">
                    Voice assistant integration will be implemented next.
                  </p>
                </div>
              </section>
            )}

            <footer className="pb-6 text-center text-xs text-gray-400">
              KAAM © 2026 · Your Work Deserves an Identity
            </footer>
          </div>
        </main>
      </div>

      {/* Floating voice button - available on every worker screen */}
      <FloatingVoiceButton />
    </div>
  );
}
