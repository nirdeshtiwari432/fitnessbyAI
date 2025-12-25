export default function WorkoutTable({ workoutPlan, onSelect }) {
  return (
    <div className="mb-8">
      <h3 className="text-xl font-semibold mb-3">🏋️ Workout Plan</h3>

      {Object.entries(workoutPlan).map(([day, exercises]) => (
        <div key={day} className="mb-6">
          <h4 className="font-bold capitalize mb-2">{day}</h4>

          <table className="w-full border border-gray-300 dark:border-gray-700 rounded-md overflow-hidden">
            <thead>
              <tr className="bg-gray-200 dark:bg-gray-700">
                <th className="p-2 text-left">Exercise</th>
                <th className="p-2 text-center">View</th>
              </tr>
            </thead>

            <tbody>
              {exercises.map((item, index) => (
                <tr key={index} className="border-t hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                  <td className="p-2">{item}</td>

                  <td className="p-2 text-center">
                    <button
                      onClick={() => onSelect(item)}
                      className="px-3 py-1 bg-indigo-600 text-white rounded text-sm hover:bg-indigo-700"
                    >
                      👁 View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
