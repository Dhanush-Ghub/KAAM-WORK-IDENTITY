
import { useState, useMemo } from "react";
import FloatingVoiceButton from "../components/voice/FloatingVoiceButton";

import {
  Search,
  MapPin,
  BriefcaseBusiness,
  ShieldCheck,
  Star,
  ArrowLeft,
  ChevronRight,
  UserRound,
  Clock,
  CheckCircle2,
  Award,
  X,
} from "lucide-react";

// Illustrative worker data.
// Replace with backend API data during integration.

const workers = [
  {
    id: "KAAM-2026-00125",
    name: "Ramesh Kumar",
    profession: "Electrician",
    location: "Hyderabad",
    area: "Miyapur",
    experience: 5,
    verification: "Verified",
    skills: [
      "House Wiring",
      "Electrical Repairs",
      "Fan Installation",
      "Lighting Installation",
      "Switchboard Repair",
    ],
    rating: null,
    workerReportedJobs: 8,
    customerConfirmedJobs: 5,
    reportedHistory: [
      {
        title: "House Wiring",
        description: "Residential electrical wiring work.",
        date: "2026-10-15",
        status: "Customer-Confirmed",
        location: "Miyapur, Hyderabad",
      },
      {
        title: "Fan Installation",
        description: "Installation of ceiling fans.",
        date: "2026-10-10",
        status: "Awaiting Customer Verification",
        location: "Kukatpally, Hyderabad",
      },
    ],
    confirmedHistory: [
      {
        title: "House Wiring",
        description: "Complete electrical wiring for a residential house.",
        date: "2026-10-15",
        location: "Miyapur, Hyderabad",
      },
      {
        title: "Lighting Installation",
        description: "Installation and testing of lighting fixtures.",
        date: "2026-09-20",
        location: "Kondapur, Hyderabad",
      },
    ],
  },
  {
    id: "KAAM-2026-00126",
    name: "Suresh Reddy",
    profession: "Plumber",
    location: "Hyderabad",
    area: "Madhapur",
    experience: 7,
    verification: "Verified",
    skills: [
      "Pipe Installation",
      "Leakage Repair",
      "Bathroom Fittings",
      "Water Tank Installation",
    ],
    rating: null,
    workerReportedJobs: 12,
    customerConfirmedJobs: 9,
    reportedHistory: [
      {
        title: "Bathroom Plumbing",
        description: "Bathroom fittings and pipe installation.",
        date: "2026-10-12",
        status: "Customer-Confirmed",
        location: "Madhapur, Hyderabad",
      },
      {
        title: "Water Leakage Repair",
        description: "Water leakage inspection and repair.",
        date: "2026-10-08",
        status: "Awaiting Customer Verification",
        location: "Gachibowli, Hyderabad",
      },
    ],
    confirmedHistory: [
      {
        title: "Bathroom Plumbing",
        description: "Installation of bathroom plumbing fittings.",
        date: "2026-10-12",
        location: "Madhapur, Hyderabad",
      },
    ],
  },
  {
    id: "KAAM-2026-00127",
    name: "Anil Sharma",
    profession: "Carpenter",
    location: "Bengaluru",
    area: "Whitefield",
    experience: 4,
    verification: "Pending",
    skills: [
      "Furniture Repair",
      "Door Installation",
      "Wood Polishing",
      "Custom Furniture",
    ],
    rating: null,
    workerReportedJobs: 4,
    customerConfirmedJobs: 2,
    reportedHistory: [
      {
        title: "Furniture Repair",
        description: "Repair of wooden furniture.",
        date: "2026-10-05",
        status: "Customer-Confirmed",
        location: "Whitefield, Bengaluru",
      },
    ],
    confirmedHistory: [
      {
        title: "Furniture Repair",
        description: "Repair and restoration of wooden furniture.",
        date: "2026-10-05",
        location: "Whitefield, Bengaluru",
      },
    ],
  },
  {
    id: "KAAM-2026-00128",
    name: "Mahesh Kumar",
    profession: "Painter",
    location: "Bengaluru",
    area: "Whitefield",
    experience: 6,
    verification: "Verified",
    skills: [
      "Interior Painting",
      "Exterior Painting",
      "Wall Finishing",
      "Waterproofing",
    ],
    rating: null,
    workerReportedJobs: 0,
    customerConfirmedJobs: 0,
    reportedHistory: [],
    confirmedHistory: [],
  },
];

const professions = [
  "All Professions",
  ...new Set(workers.map((worker) => worker.profession)),
];

const locations = [
  "All Locations",
  ...new Set(workers.map((worker) => worker.location)),
];

// Verification badge

function VerificationBadge({ status }) {
  const verified = status === "Verified";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
        verified
          ? "bg-green-50 text-green-700"
          : "bg-amber-50 text-amber-700"
      }`}
    >
      <ShieldCheck size={13} />
      Identity {status}
    </span>
  );
}

// Work evidence badge

function EvidenceBadge({ status }) {
  const confirmed = status === "Customer-Confirmed";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
        confirmed
          ? "bg-green-50 text-green-700"
          : "bg-amber-50 text-amber-700"
      }`}
    >
      {confirmed ? (
        <CheckCircle2 size={13} />
      ) : (
        <Clock size={13} />
      )}
      {status}
    </span>
  );
}

// Worker card

function WorkerCard({ worker, onViewProfile }) {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-[#54245E]/40 hover:shadow-md">

      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#54245E]/10 text-[#54245E]">
            <UserRound size={25} />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-bold text-gray-900">
                {worker.name}
              </h3>

              {worker.rating !== null && (
                <span className="flex items-center gap-1 text-sm font-semibold text-amber-600">
                  <Star size={14} fill="currentColor" />
                  {worker.rating}/5
                </span>
              )}
            </div>

            <p className="mt-1 text-sm text-gray-500">
              {worker.profession}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-3 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <MapPin size={14} />
          {worker.area}, {worker.location}
        </span>

        <span className="flex items-center gap-1">
          <BriefcaseBusiness size={14} />
          {worker.experience} years (Self-declared)
        </span>
      </div>

      <p className="mt-3 text-xs text-gray-400">
        KAAM ID: {worker.id}
      </p>

      <div className="mt-3">
        <VerificationBadge status={worker.verification} />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-gray-50 p-3">
          <p className="text-lg font-bold text-gray-800">
            {worker.workerReportedJobs}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Worker-reported jobs
          </p>
        </div>

        <div className="rounded-xl bg-green-50 p-3">
          <p className="text-lg font-bold text-green-700">
            {worker.customerConfirmedJobs}
          </p>
          <p className="mt-1 text-xs text-green-700">
            Customer-confirmed jobs
          </p>
        </div>
      </div>

      <button
        onClick={onViewProfile}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#54245E] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#401847]"
      >
        View Full Profile
        <ChevronRight size={17} />
      </button>
    </article>
  );
}

// Work history item

function WorkItem({ job, confirmed = false }) {
  return (
    <div className="rounded-xl border border-gray-200 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 className="font-semibold text-gray-900">
            {job.title}
          </h4>

          <p className="mt-1 text-sm leading-6 text-gray-500">
            {job.description}
          </p>
        </div>

        {confirmed ? (
          <EvidenceBadge status="Customer-Confirmed" />
        ) : (
          <EvidenceBadge status={job.status} />
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <Clock size={13} />
          {job.date}
        </span>

        <span className="flex items-center gap-1">
          <MapPin size={13} />
          {job.location}
        </span>
      </div>
    </div>
  );
}

// Worker profile

function WorkerProfile({ worker, onBack }) {
  const [historyTab, setHistoryTab] = useState("confirmed");

  return (
    <div className="space-y-6">

      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm font-medium text-[#54245E] hover:underline"
      >
        <ArrowLeft size={18} />
        Back to Search
      </button>

      {/* Profile header */}

      <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">

          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#54245E]/10 text-[#54245E]">
            <UserRound size={42} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">
                {worker.name}
              </h1>

              {worker.rating !== null && (
                <span className="flex items-center gap-1 text-sm font-semibold text-amber-600">
                  <Star size={16} fill="currentColor" />
                  {worker.rating}/5
                </span>
              )}
            </div>

            <p className="mt-2 text-gray-600">
              {worker.profession}
            </p>

            <div className="mt-3 flex flex-wrap gap-3 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <MapPin size={15} />
                {worker.area}, {worker.location}
              </span>

              <span className="flex items-center gap-1">
                <BriefcaseBusiness size={15} />
                {worker.experience} years experience
              </span>
            </div>

            <div className="mt-4">
              <VerificationBadge status={worker.verification} />
            </div>

            <p className="mt-3 text-xs text-gray-400">
              KAAM ID: {worker.id}
            </p>
          </div>
        </div>
      </section>

      {/* Professional Experience */}

      <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
        <h2 className="flex items-center gap-2 font-bold text-gray-900">
          <Award size={20} className="text-[#54245E]" />
          Professional Experience
        </h2>

        <div className="mt-4 rounded-xl bg-blue-50 p-4">
          <p className="text-sm font-semibold text-blue-800">
            {worker.experience} Years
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

      {/* Skills */}

      <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
        <h2 className="flex items-center gap-2 font-bold text-gray-900">
          <BriefcaseBusiness size={20} className="text-[#54245E]" />
          Skills and Specializations
        </h2>

        <div className="mt-4 flex flex-wrap gap-2">
          {worker.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg bg-purple-50 px-3 py-2 text-sm font-medium text-[#54245E]"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Work statistics */}

      <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
        <h2 className="font-bold text-gray-900">
          Work History Overview
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-blue-50 p-4">
            <p className="text-2xl font-bold text-blue-700">
              {worker.experience}
            </p>
            <p className="mt-1 text-xs text-blue-700">
              Years (Self-declared)
            </p>
          </div>

          <div className="rounded-xl bg-amber-50 p-4">
            <p className="text-2xl font-bold text-amber-700">
              {worker.workerReportedJobs}
            </p>
            <p className="mt-1 text-xs text-amber-700">
              Worker-reported jobs
            </p>
          </div>

          <div className="rounded-xl bg-green-50 p-4">
            <p className="text-2xl font-bold text-green-700">
              {worker.customerConfirmedJobs}
            </p>
            <p className="mt-1 text-xs text-green-700">
              Customer-confirmed jobs
            </p>
          </div>
        </div>

        <p className="mt-4 text-xs leading-5 text-gray-500">
          Worker-reported jobs may include jobs awaiting customer
          verification. Customer-confirmed jobs are independently
          confirmed. These categories should not be treated as equivalent.
        </p>
      </section>

      {/* Detailed history */}

      <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
        <h2 className="font-bold text-gray-900">
          Work History
        </h2>

        <div className="mt-5 flex gap-2 overflow-x-auto border-b border-gray-100 pb-3">
          <button
            onClick={() => setHistoryTab("confirmed")}
            className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium ${
              historyTab === "confirmed"
                ? "bg-[#54245E] text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            Customer-Confirmed
          </button>

          <button
            onClick={() => setHistoryTab("reported")}
            className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium ${
              historyTab === "reported"
                ? "bg-[#54245E] text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            Worker-Reported
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {historyTab === "confirmed" && (
            worker.confirmedHistory.length > 0 ? (
              worker.confirmedHistory.map((job, index) => (
                <WorkItem
                  key={index}
                  job={job}
                  confirmed
                />
              ))
            ) : (
              <p className="py-8 text-center text-sm text-gray-500">
                No customer-confirmed jobs available.
              </p>
            )
          )}

          {historyTab === "reported" && (
            worker.reportedHistory.length > 0 ? (
              worker.reportedHistory.map((job, index) => (
                <WorkItem key={index} job={job} />
              ))
            ) : (
              <p className="py-8 text-center text-sm text-gray-500">
                No worker-reported jobs available.
              </p>
            )
          )}
        </div>
      </section>

      {/* Feedback information */}

      <div className="rounded-xl bg-gray-50 p-4 text-center">
        <p className="text-xs leading-5 text-gray-500">
          Worker information and work history are displayed
          for reference. Customer feedback submission is not
          available on this website.
        </p>
      </div>
    </div>
  );
}

// Main Customer Page

export default function CustomerPage() {
  const [search, setSearch] = useState("");
  const [profession, setProfession] = useState("All Professions");
  const [location, setLocation] = useState("All Locations");
  const [selectedWorker, setSelectedWorker] = useState(null);

  // Search by name, KAAM ID, profession, city, or area.

  const filteredWorkers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return workers.filter((worker) => {
      const matchesSearch =
        !query ||
        worker.name.toLowerCase().includes(query) ||
        worker.id.toLowerCase().includes(query) ||
        worker.profession.toLowerCase().includes(query) ||
        worker.location.toLowerCase().includes(query) ||
        worker.area.toLowerCase().includes(query);

      const matchesProfession =
        profession === "All Professions" ||
        worker.profession === profession;

      const matchesLocation =
        location === "All Locations" ||
        worker.location === location;

      return (
        matchesSearch &&
        matchesProfession &&
        matchesLocation
      );
    });
  }, [search, profession, location]);

  const clearFilters = () => {
    setSearch("");
    setProfession("All Professions");
    setLocation("All Locations");
  };

  const goToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openWorkerProfile = (worker) => {
    setSelectedWorker(worker);
    goToTop();
  };

  const backToSearch = () => {
    setSelectedWorker(null);
    goToTop();
  };

  return (
    <div className="min-h-screen bg-[#f8f6fa]">

      {/* Header */}

      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center px-4 py-4 sm:px-7">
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
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-7 sm:py-10">

        {selectedWorker ? (
          <WorkerProfile
            worker={selectedWorker}
            onBack={backToSearch}
          />
        ) : (
          <div className="space-y-8">

            {/* Hero */}

            <section className="rounded-3xl bg-[#54245E] px-6 py-10 text-white sm:px-10 sm:py-14">
              <p className="text-sm font-medium text-purple-200">
                Welcome to KAAM
              </p>

              <h1 className="mt-3 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
                Find the right professional for your work.
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-purple-100 sm:text-base">
                Discover skilled workers, explore their professional
                profiles and review their verified work history
                before making your decision.
              </p>
            </section>

            {/* Search */}

            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-5">
                <h2 className="text-lg font-bold text-gray-900">
                  Find Skilled Professionals
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Search by worker name, KAAM ID, profession, city or area.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">

                <div className="relative md:col-span-6">
                  <Search
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Name, KAAM ID, profession or area..."
                    className="w-full rounded-xl border border-gray-300 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-[#54245E] focus:ring-2 focus:ring-[#54245E]/10"
                  />
                </div>

                <div className="md:col-span-3">
                  <select
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#54245E]"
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
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#54245E]"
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
                  className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 md:col-span-1"
                  title="Clear filters"
                >
                  <X size={17} />
                  <span className="md:hidden">Clear filters</span>
                </button>
              </div>
            </section>

            {/* Evidence explanation */}

            <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <h3 className="font-semibold text-blue-800">
                  Self-Declared Experience
                </h3>

                <p className="mt-2 text-sm leading-6 text-blue-700">
                  Experience claimed by the worker. Not independently verified.
                </p>
              </div>

              <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">
                <h3 className="font-semibold text-amber-800">
                  Worker-Reported Jobs
                </h3>

                <p className="mt-2 text-sm leading-6 text-amber-700">
                  Jobs submitted by workers. These may be awaiting customer confirmation.
                </p>
              </div>

              <div className="rounded-xl border border-green-100 bg-green-50 p-4">
                <h3 className="font-semibold text-green-800">
                  Customer-Confirmed Jobs
                </h3>

                <p className="mt-2 text-sm leading-6 text-green-700">
                  Jobs independently confirmed by customers.
                </p>
              </div>
            </section>

            {/* Worker listings */}

            <section>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Available Professionals
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Explore worker profiles and their work evidence.
                  </p>
                </div>

                <span className="rounded-full bg-purple-50 px-3 py-2 text-sm font-semibold text-[#54245E]">
                  {filteredWorkers.length} Workers Found
                </span>
              </div>

              {filteredWorkers.length === 0 ? (
                <div className="rounded-2xl border border-gray-200 bg-white px-5 py-16 text-center">
                  <Search
                    size={38}
                    className="mx-auto text-gray-300"
                  />

                  <h3 className="mt-4 font-semibold text-gray-800">
                    No workers found
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Try another name, KAAM ID, profession or location.
                  </p>

                  <button
                    onClick={clearFilters}
                    className="mt-5 rounded-xl bg-[#54245E] px-5 py-3 text-sm font-semibold text-white"
                  >
                    Clear Search
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {filteredWorkers.map((worker) => (
                    <WorkerCard
                      key={worker.id}
                      worker={worker}
                      onViewProfile={() => openWorkerProfile(worker)}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Footer */}

            <footer className="border-t border-gray-200 pt-6 text-center">
              <p className="text-sm font-semibold text-[#54245E]">
                KAAM – Your Work Deserves an Identity
              </p>

              <p className="mt-2 text-xs text-gray-400">
                Explore professionals. Review their work evidence.
                Make informed decisions.
              </p>
            </footer>
          </div>
        )}
      </main>

      {/* Floating Voice Button */}

      <FloatingVoiceButton />
    </div>
  );
}
