
import { useState } from "react";
import { BriefcaseBusiness } from "lucide-react";

const professionSkills = {
  Electrician: ["Wiring", "Electrical Repairs", "Installation", "Maintenance"],
  Plumber: ["Pipe Fitting", "Leak Repair", "Bathroom Fittings", "Drainage"],
  Carpenter: ["Furniture Making", "Woodwork", "Door Fitting", "Repairs"],
  Painter: ["Wall Painting", "Interior Painting", "Exterior Painting"],
  Mechanic: ["Engine Repair", "Vehicle Servicing", "Diagnostics"],
  "AC Technician": ["AC Installation", "AC Repair", "Gas Refilling", "Maintenance"],
  Mason: ["Brickwork", "Plastering", "Tiling", "Construction"],
  "Interior Designer": [
    "Residential Interiors",
    "Commercial Interiors",
    "Modular Kitchens",
    "Space Planning",
    "Renovation",
  ],
  Other: [],
};

export default function ProfessionalDetails({ onComplete }) {
  const [profession, setProfession] = useState("");
  const [skills, setSkills] = useState([]);
  const [experience, setExperience] = useState("");
  const [introduction, setIntroduction] = useState("");
  const [customSkill, setCustomSkill] = useState("");
  const [error, setError] = useState("");

  const availableSkills = professionSkills[profession] || [];

  const toggleSkill = (skill) => {
    setSkills((previous) =>
      previous.includes(skill)
        ? previous.filter((item) => item !== skill)
        : [...previous, skill]
    );
  };

  const addCustomSkill = () => {
    const skill = customSkill.trim();

    if (skill && !skills.includes(skill)) {
      setSkills((previous) => [...previous, skill]);
      setCustomSkill("");
    }
  };

  const submit = () => {
    if (!profession || skills.length === 0 || experience === "") {
      setError("Please complete all required professional details.");
      return;
    }

    const years = Number(experience);

    if (!Number.isInteger(years) || years < 0 || years > 70) {
      setError("Enter a valid experience between 0 and 70 years.");
      return;
    }

    onComplete({
      profession,
      skills,
      experience: years,
      introduction: introduction.trim(),
    });
  };

  return (
    <section className="bg-white border rounded-2xl p-5 md:p-7 space-y-5">

      <div className="flex items-center gap-3">
        <BriefcaseBusiness size={24} className="text-[#54245E]" />
        <div>
          <h2 className="text-lg font-bold">Professional Details</h2>
          <p className="text-sm text-gray-500">
            Tell us about your work and skills.
          </p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Profession *
        </label>

        <select
          value={profession}
          onChange={(e) => {
            setProfession(e.target.value);
            setSkills([]);
          }}
          className="w-full border rounded-xl px-4 py-3 bg-white"
        >
          <option value="">Select your profession</option>
          {Object.keys(professionSkills).map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>

      {profession && (
        <div>
          <label className="block text-sm font-medium mb-3">
            Specific Skills * (Select multiple)
          </label>

          <div className="flex flex-wrap gap-2">
            {availableSkills.map((skill) => (
              <button
                key={skill}
                type="button"
                onClick={() => toggleSkill(skill)}
                className={`border rounded-full px-3 py-2 text-sm ${
                  skills.includes(skill)
                    ? "bg-[#54245E] text-white border-[#54245E]"
                    : "bg-white text-gray-700"
                }`}
              >
                {skill}
              </button>
            ))}
          </div>

          <div className="flex gap-2 mt-4">
            <input
              value={customSkill}
              onChange={(e) => setCustomSkill(e.target.value)}
              placeholder="Add another skill"
              className="flex-1 min-w-0 border rounded-xl px-3 py-2"
            />
            <button
              type="button"
              onClick={addCustomSkill}
              className="bg-gray-100 px-4 rounded-xl"
            >
              Add
            </button>
          </div>

          {skills.length > 0 && (
            <p className="text-sm text-gray-500 mt-3">
              Selected: {skills.join(", ")}
            </p>
          )}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium mb-2">
          Years of Experience *
        </label>
        <input
          type="number"
          min="0"
          max="70"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          placeholder="Example: 5"
          className="w-full border rounded-xl px-4 py-3"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Professional Introduction (Optional)
        </label>
        <textarea
          value={introduction}
          onChange={(e) => setIntroduction(e.target.value)}
          placeholder="Briefly describe your work experience..."
          rows={3}
          className="w-full border rounded-xl px-4 py-3 resize-y"
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        onClick={submit}
        className="w-full bg-[#54245E] text-white rounded-xl py-3 font-semibold"
      >
        Continue to Identity Verification
      </button>

    </section>
  );
}
