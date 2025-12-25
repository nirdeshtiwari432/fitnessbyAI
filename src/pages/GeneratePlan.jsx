import { useState } from "react";
import { api } from "../services/api";
import WorkoutTable from "../components/WorkoutTable";
import DietTable from "../components/DietTable";
import TipsList from "../components/TipsList";
import { exportToPDF } from "../utils/exportPdf";
import {
  speakText,
  stopSpeaking,
  pauseSpeaking,
  resumeSpeaking,
} from "../utils/speak";
import ImageModal from "../components/ImageModal";

export default function GeneratePlan() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    height: "",
    weight: "",
    goal: "",
    level: "",
    location: "",
    diet: "",
    medical: "",
    stress: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const generatePlan = async () => {
    try {
      setLoading(true);

      const res = await api.post("/plan/generate", {
        ...form,
        age: Number(form.age),
        height: Number(form.height),
        weight: Number(form.weight),
      });

      setResult(res.data.data);
    } catch (err) {
      console.error(err);
      alert("Failed to generate plan");
    } finally {
      setLoading(false);
    }
  };

  const handleSpeakWorkout = () => {
    if (!result) return;
    speakText(JSON.stringify(result.workoutPlan));
  };

  const handleSpeakDiet = () => {
    if (!result) return;
    speakText(JSON.stringify(result.dietPlan));
  };

  return (
    <section className="px-6 py-10 max-w-4xl mx-auto">

      <h2 className="text-3xl font-bold mb-6 text-center">
        Generate Your AI Fitness Plan
      </h2>

      {/* FORM */}
      <div className="grid md:grid-cols-2 gap-4 bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow">

        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="input" />

        <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} className="input" />

        <select name="gender" value={form.gender} onChange={handleChange} className="input">
          <option value="">Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <input name="height" type="number" placeholder="Height (cm)" value={form.height} onChange={handleChange} className="input" />

        <input name="weight" type="number" placeholder="Weight (kg)" value={form.weight} onChange={handleChange} className="input" />

        <select name="goal" value={form.goal} onChange={handleChange} className="input">
          <option value="">Fitness Goal</option>
          <option>Weight Loss</option>
          <option>Muscle Gain</option>
          <option>Endurance</option>
          <option>General Fitness</option>
        </select>

        <select name="level" value={form.level} onChange={handleChange} className="input">
          <option value="">Fitness Level</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

        <select name="location" value={form.location} onChange={handleChange} className="input">
          <option value="">Workout Location</option>
          <option>Home</option>
          <option>Gym</option>
          <option>Outdoor</option>
        </select>

        <select name="diet" value={form.diet} onChange={handleChange} className="input">
          <option value="">Diet Preference</option>
          <option>Veg</option>
          <option>Non-Veg</option>
          <option>Vegan</option>
          <option>Keto</option>
        </select>

        <input
          name="stress"
          placeholder="Stress Level (Low / Medium / High)"
          value={form.stress}
          onChange={handleChange}
          className="input"
        />

        <textarea
          name="medical"
          placeholder="Medical History (Optional)"
          value={form.medical}
          onChange={handleChange}
          className="input md:col-span-2"
          rows={3}
        />
      </div>

      {/* BUTTON */}
      <button
        onClick={generatePlan}
        disabled={loading}
        className="w-full mt-6 bg-black dark:bg-white text-white dark:text-black py-3 rounded font-semibold"
      >
        {loading ? "Generating..." : "Generate Plan"}
      </button>

      {/* RESULT */}
      {result && (
        <div id="plan-content" className="mt-10 space-y-8">

          {/* Controls */}
          <div className="flex flex-wrap gap-3">
            <button onClick={() => exportToPDF("plan-content")} className="btn bg-blue-600">
              📄 Export PDF
            </button>

            <button onClick={handleSpeakWorkout} className="btn bg-green-600">
              🔊 Workout
            </button>

            <button onClick={handleSpeakDiet} className="btn bg-green-700">
              🍽 Diet
            </button>

            <button onClick={pauseSpeaking} className="btn bg-yellow-500">
              ⏸ Pause
            </button>

            <button onClick={resumeSpeaking} className="btn bg-indigo-600">
              ▶ Resume
            </button>

            <button onClick={stopSpeaking} className="btn bg-red-600">
              ⛔ Stop
            </button>
          </div>

          <WorkoutTable
            workoutPlan={result.workoutPlan}
            onSelect={setImage}
          />

          <DietTable
            dietPlan={result.dietPlan}
            onSelect={setImage}
          />

          <TipsList tips={result.tips} />
        </div>
      )}

      {/* IMAGE MODAL */}
      <ImageModal image={image} onClose={() => setImage(null)} />
    </section>
  );
}
