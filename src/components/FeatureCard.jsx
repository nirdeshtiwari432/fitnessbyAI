export default function FeatureCard({ title, desc }) {
  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-lg shadow">
      <h3 className="font-semibold text-xl mb-2">{title}</h3>
      <p className="opacity-80">{desc}</p>
    </div>
  );
}
