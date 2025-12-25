export default function DietTable({ dietPlan, onSelect }) {
  return (
    <div className="mb-8">
      <h3 className="text-xl font-semibold mb-3">🥗 Diet Plan</h3>

      <table className="w-full border border-gray-300 dark:border-gray-700 rounded-md overflow-hidden">
        <thead>
          <tr className="bg-gray-200 dark:bg-gray-700">
            <th className="p-2 text-left">Meal</th>
            <th className="p-2 text-left">Items</th>
            <th className="p-2 text-center">View</th>
          </tr>
        </thead>

        <tbody>
          {Object.entries(dietPlan).map(([meal, items]) => (
            <tr key={meal} className="border-t">
              <td className="p-2 font-medium capitalize">{meal}</td>

              <td className="p-2">
                <ul className="list-disc ml-5 space-y-1">
                  {items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </td>

              <td className="p-2 text-center">
                <button
                  onClick={() => onSelect(`${meal} - ${items[0]}`)}
                  className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                >
                  👁 View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
