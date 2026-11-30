
const TicketTable = ({
  tickets,
  drafts,
  errors,
  savingId,
  onStatusChange,
  onSave,
  onRetry,
}) => {
  const statusStyles = {
    Open: "bg-red-50 text-red-700 ring-red-200",
    "In progress": "bg-amber-50 text-amber-700 ring-amber-200",
    Resolved: "bg-green-50 text-green-700 ring-green-200",
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="w-full min-w-[750px] text-left text-sm">

        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-5 py-4">Ticket ID</th>
            <th className="px-5 py-4">Ticket Title</th>
            <th className="px-5 py-4">Saved Status</th>
            <th className="px-5 py-4">Change Status</th>
            <th className="px-5 py-4">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">

          {tickets.map((ticket) => (
            <tr key={ticket.id} className="hover:bg-slate-50">
              <td className="px-5 py-5 font-semibold text-slate-700">#{ticket.id}</td>
              <td className="px-5 py-5 font-medium text-slate-800">{ticket.title}</td>
              <td className="px-5 py-5">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
                    statusStyles[ticket.status]
                  }`}>
                  {ticket.status}
                </span>
              </td>
              <td className="px-5 py-5">
                <select
                  value={drafts[ticket.id] ?? ticket.status}
                  onChange={(e) =>
                    onStatusChange(ticket.id, e.target.value)
                  }
                  disabled={savingId === ticket.id}
                  aria-label={`Change status for ticket ${ticket.id}`}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50">
                  <option value="Open">Open</option>
                  <option value="In progress">In progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </td>
              <td className="px-5 py-5">
                {errors[ticket.id] ? (
                  <button
                    onClick={() => onRetry(ticket.id)}
                    disabled={savingId !== null}
                    className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700 disabled:opacity-50">
                    {savingId === ticket.id ? "Retrying..." : "Retry"}
                  </button>
                ) : (
                  <button
                    onClick={() => onSave(ticket.id)}
                    disabled={
                      savingId !== null ||
                      (drafts[ticket.id] ?? ticket.status) === ticket.status
                    }
                    className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40">
                    {savingId === ticket.id ? "Saving..." : "Save"}
                  </button>
                )}

                {errors[ticket.id] && (
                  <p role="alert" className="mt-2 max-w-44 text-xs text-red-600">
                    {errors[ticket.id]}
                  </p>
                )}
              </td>

            </tr>
          ))}

        </tbody>
      </table>
    </div>
  )
}
export default TicketTable;
