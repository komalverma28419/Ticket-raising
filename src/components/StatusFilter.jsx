const StatusFilter = ({ filter, setFilter }) => {
  const statuses = [
    "All",
    "Open",
    "In progress",
    "Resolved",
  ];

  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {statuses.map((status) => (
        <button
          key={status}
          onClick={() => setFilter(status)}
          aria-pressed={filter === status}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
            filter === status
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          {status}
        </button>
      ))}
    </div>
  )
}
export default StatusFilter
