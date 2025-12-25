import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="grid md:grid-cols-3 gap-6 px-10 pb-20">
        <FeatureCard
          title="Workout Plans"
          desc="AI-generated personalized workout routines"
        />
        <FeatureCard
          title="Diet Plans"
          desc="Custom meals based on your preferences"
        />
        <FeatureCard
          title="Voice & Images"
          desc="Listen to plans and visualize exercises"
        />
      </section>
    </>
  );
}
