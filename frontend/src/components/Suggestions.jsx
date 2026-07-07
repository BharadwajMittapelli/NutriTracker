const suggestions = [
  { name: 'Greek Yogurt', emoji: '🥛', badge: '+ 15g Protein', badgeColor: 'bg-blue-50 text-blue-600' },
  { name: 'Quinoa Bowl', emoji: '🥗', badge: '+ 45g Carbs', badgeColor: 'bg-amber-50 text-amber-600' },
  { name: 'Avocado Toast', emoji: '🥑', badge: '+ 12g Fat', badgeColor: 'bg-rose-50 text-rose-600' },
  { name: 'Salmon Fillet', emoji: '🐟', badge: '+ 25g Protein', badgeColor: 'bg-blue-50 text-blue-600' },
  { name: 'Sweet Potato', emoji: '🍠', badge: '+ 35g Carbs', badgeColor: 'bg-amber-50 text-amber-600' },
  { name: 'Mixed Nuts', emoji: '🥜', badge: '+ 18g Fat', badgeColor: 'bg-rose-50 text-rose-600' },
];

function Suggestions() {
  return (
    <section>
      <div className="px-4 mb-3">
        <h2 className="text-lg font-semibold text-gray-800">Smart Suggestions</h2>
        <p className="text-sm text-gray-400">Based on your remaining macros</p>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 px-4 no-scrollbar">
        {suggestions.map((item) => (
          <div
            key={item.name}
            className="min-w-[160px] bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition"
          >
            <span className="text-3xl">{item.emoji}</span>
            <p className="font-medium text-sm text-gray-800 mt-2">{item.name}</p>
            <span
              className={`text-xs rounded-full px-2 py-0.5 mt-2 inline-block ${item.badgeColor}`}
            >
              {item.badge}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Suggestions;
