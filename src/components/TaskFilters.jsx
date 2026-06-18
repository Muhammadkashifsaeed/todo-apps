export default function TaskFilters({ filter, setFilter, counts }) {
  const filters = [
    { key: 'all', label: 'All', count: counts.total },
    { key: 'active', label: 'Active', count: counts.active },
    { key: 'completed', label: 'Completed', count: counts.completed },
  ];

  return (
    <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
      {filters.map(({ key, label, count }) => (
        <button
          key={key}
          onClick={() => setFilter(key)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all duration-200 ${
            filter === key
              ? 'bg-primary text-white shadow-md'
              : 'bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark text-muted-light dark:text-muted-dark hover:border-primary hover:text-primary'
          }`}
        >
          {label}
          <span className={`px-2 py-0.5 rounded-full text-xs ${
            filter === key
              ? 'bg-white/20 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-muted-light dark:text-muted-dark'
          }`}>
            {count}
          </span>
        </button>
      ))}
    </div>
  );
}
