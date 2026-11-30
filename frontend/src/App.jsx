
import { Routes, Route, useNavigate } from "react-router-dom";

import {
  HardHat,
  Users,
  ArrowRight,
  ArrowLeft,
  UserPlus,
  LogIn,
  BriefcaseBusiness,
  ShieldCheck,
  Mic,
} from "lucide-react";

import RegistrationPage from "./pages/registration/RegistrationPage";
import WelcomePage from "./pages/WelcomePage";
import WorkerPage from "./pages/WorkerPage";

// Shared layout
function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[#f8f6fa]">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#54245E] text-white rounded-lg p-2">
              <BriefcaseBusiness size={23} />
            </div>

            <span className="text-2xl font-bold tracking-tight text-[#54245E]">
              KAAM
            </span>
          </div>

          <span className="hidden sm:block text-sm text-gray-500">
            Your Work Deserves an Identity
          </span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 py-10 md:py-16">
        {children}
      </main>

      <footer className="text-center text-xs text-gray-500 py-6">
        KAAM © 2026 | Empowering India's Skilled Workforce
      </footer>
    </div>
  );
}

// Reusable choice card
function ChoiceCard({
  icon: Icon,
  title,
  description,
  buttonText,
  onClick,
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-7 md:p-9 shadow-sm hover:shadow-lg hover:border-[#54245E]/40 transition duration-300 flex flex-col">

      <div className="w-14 h-14 rounded-xl bg-[#54245E]/10 text-[#54245E] flex items-center justify-center mb-5">
        <Icon size={29} strokeWidth={1.8} />
      </div>

      <h3 className="text-xl md:text-2xl font-bold text-gray-900">
        {title}
      </h3>

      <p className="text-gray-500 mt-3 text-sm md:text-base leading-relaxed flex-1">
        {description}
      </p>

      <button
        type="button"
        onClick={onClick}
        className="mt-7 w-full bg-[#54245E] hover:bg-[#401847] text-white rounded-xl py-3.5 px-5 font-semibold flex items-center justify-center gap-2 transition"
      >
        {buttonText}
        <ArrowRight size={18} />
      </button>
    </div>
  );
}

// Main Home Page
function HomePage() {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="max-w-3xl mx-auto text-center mb-10 md:mb-14">

        <div className="inline-flex items-center gap-2 bg-[#54245E]/10 text-[#54245E] px-4 py-2 rounded-full text-sm font-medium mb-5">
          <Mic size={17} />
          Voice-first Professional Identity
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Welcome to <span className="text-[#54245E]">KAAM!</span>
        </h1>

        <p className="text-gray-500 mt-4 text-base md:text-lg leading-relaxed">
          Your skills deserve recognition. Your work deserves an identity.
          Choose how you would like to continue.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">

        <ChoiceCard
          icon={HardHat}
          title="I'm a Worker"
          description="Create your professional identity, showcase your skills, record completed jobs and build your work credibility."
          buttonText="Continue as Worker"
          onClick={() => navigate("/worker")}
        />

        <ChoiceCard
          icon={Users}
          title="I'm a Customer"
          description="Explore skilled professionals, discover their profiles and find the right person for your work."
          buttonText="Continue as Customer"
          onClick={() => navigate("/customer")}
        />

      </div>

      <div className="max-w-4xl mx-auto mt-10 flex items-center justify-center gap-2 text-sm text-gray-500">
        <ShieldCheck size={18} className="text-[#54245E]" />
        A platform built to recognize and empower skilled workers.
      </div>
    </Layout>
  );
}

// Worker Selection Page
// This is different from the actual Worker Dashboard.
function WorkerSelectionPage() {
  const navigate = useNavigate();

  return (
    <Layout>
      <button
        type="button"
        onClick={() => navigate("/")}
        className="flex items-center gap-2 text-[#54245E] font-medium mb-9 hover:underline"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="text-center max-w-2xl mx-auto mb-10">

        <div className="mx-auto w-16 h-16 rounded-2xl bg-[#54245E]/10 text-[#54245E] flex items-center justify-center mb-5">
          <HardHat size={34} />
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Welcome, Worker!
        </h1>

        <p className="text-gray-500 mt-3">
          Whether you're new to KAAM or already have an identity,
          we're here to help you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">

        <ChoiceCard
          icon={UserPlus}
          title="New User Registration"
          description="New to KAAM? Start building your professional identity. Register using your mobile number and verify it through OTP."
          buttonText="Register Now"
          onClick={() => navigate("/worker/register")}
        />

        <ChoiceCard
          icon={LogIn}
          title="Existing Worker Login"
          description="Already registered? Access your KAAM account using your unique KAAM ID or registered mobile number."
          buttonText="Login to KAAM"
          onClick={() => navigate("/worker/welcome")}
        />

      </div>
    </Layout>
  );
}

// Placeholder pages
function DestinationPage({ title, description }) {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="max-w-xl mx-auto text-center py-10">

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#54245E] font-medium mb-12"
        >
          <ArrowLeft size={18} />
          Go Back
        </button>

        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#54245E]/10 text-[#54245E] flex items-center justify-center mb-6">
          <BriefcaseBusiness size={32} />
        </div>

        <h1 className="text-3xl font-bold text-gray-900">
          {title}
        </h1>

        <p className="text-gray-500 mt-4 leading-relaxed">
          {description}
        </p>

        <div className="mt-8 bg-white border border-gray-200 rounded-xl p-5 text-sm text-gray-500">
          This section is reserved for the next development stage.
        </div>

      </div>
    </Layout>
  );
}

// Application Routes
function App() {
  return (
    <Routes>

      {/* Main entry page */}
      <Route
        path="/"
        element={<HomePage />}
      />

      {/* Worker registration/login selection */}
      <Route
        path="/worker"
        element={<WorkerSelectionPage />}
      />

      {/* Worker registration */}
      <Route
        path="/worker/register"
        element={<RegistrationPage />}
      />

      {/* Existing worker login */}
      <Route
        path="/worker/welcome"
        element={<WelcomePage />}
      />

      <Route
        path="/worker/login"
        element={<WelcomePage />}
      />

      {/* Actual worker dashboard */}
      <Route
        path="/worker/dashboard"
        element={<WorkerPage />}
      />

      {/* Customer page */}
      <Route
        path="/customer"
        element={
          <DestinationPage
            title="Customer Access"
            description="Welcome to KAAM. The customer-facing experience will be developed in the next stage. No login or registration is required."
          />
        }
      />

      {/* Invalid routes */}
      <Route
        path="*"
        element={
          <DestinationPage
            title="Page Not Found"
            description="The requested page does not exist."
          />
        }
      />

    </Routes>
  );
}

export default App;
