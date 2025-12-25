export default function TipsList({ tips }) {
  return (
    <div className="mb-8">
      <h3 className="text-xl font-semibold mb-3">💡 Tips</h3>

      <ul className="list-disc ml-6 space-y-2">
        {tips.map((tip, index) => (
          <li key={index}>{tip}</li>
        ))}
      </ul>
    </div>
  );
}
