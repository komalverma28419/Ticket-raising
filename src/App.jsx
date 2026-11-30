import { useEffect, useState } from "react";
import { getTickets, updateTicketStatus} from "./services/ticketApi";
import StatusFilter from "./components/StatusFilter";
import TicketTable from "./components/TicketTable";
import { Ticket, CircleDot, Clock, CheckCircle2,} from "lucide-react";

function App() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [drafts, setDrafts] = useState({});
  const [errors, setErrors] = useState({});
  const [savingId, setSavingId] = useState(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const loadTickets = async () => {
      try {
        const data = await getTickets();
        setTickets(data);
      } catch (error) {
        setLoadError("Unable to load tickets. Please refresh.");
      } finally {
        setLoading(false);
      }
    };

    loadTickets();
  }, []);

  const handleStatusChange = (id, status) => {
    setDrafts((prev) => ({ ...prev, [id]: status }));
    setErrors((prev) => ({ ...prev, [id]: "" }));
  };

  const handleSave = async (id) => {
    const newStatus = drafts[id];
    if (!newStatus || savingId !== null) return;

    setSavingId(id);

    try {
      const updatedTickets = await updateTicketStatus(id, newStatus);
      setTickets(updatedTickets);
      setDrafts((prev) => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });

      setErrors((prev) => ({ ...prev, [id]: "" }));
    } catch (error) {
      setErrors((prev) => ({
        ...prev,
        [id]: error.message,
      }));
    } finally {
      setSavingId(null);
    }
  };

  const filteredTickets =
    filter === "All" ? tickets : tickets.filter((ticket) => ticket.status === filter);

 const stats = [
  {
    label: "Total Tickets",
    value: tickets.length,
    icon: Ticket,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    label: "Open",
    value: tickets.filter((t) => t.status === "Open").length,
    icon: CircleDot,
    color: "text-red-600",
    bg: "bg-red-50",
  },
  {
    label: "In Progress",
    value: tickets.filter((t) => t.status === "In progress").length,
    icon: Clock,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    label: "Resolved",
    value: tickets.filter((t) => t.status === "Resolved").length,
    icon: CheckCircle2,
    color: "text-green-600",
    bg: "bg-green-50",
  },
]

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/*------------------------------------------- Header ---------------------------------*/}
        <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Support Ticket Dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-500">Manage and track customer support requests. </p>
          </div>
          <span className="w-fit rounded-lg bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            RSVR Tech Assignment
          </span>
        </header>

        {/*------------------------------------ Statistics ----------------------------------------*/}
        <section className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div key={stat.label}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                <p className="text-sm font-medium text-slate-500"> {stat.label}</p>
                <div className="mt-3 flex items-center justify-between">
                  <h2 className="text-3xl font-bold text-slate-900">{stat.value}</h2>
                  <span className={`inline-flex items-center justify-center rounded-xl p-3 ${stat.bg} ${stat.color}`}>
                    <Icon size={22} strokeWidth={2} />
                  </span>
                </div>
              </div>
            )
          })}
        </section>

        {/*-------------------------------------- Tickets ------------------------------------ */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">Support Tickets</h2>
            <p className="mt-1 text-sm text-slate-500">View, filter and update your tickets.</p>
          </div>

          <StatusFilter filter={filter}setFilter={setFilter}/>

          {loading ? (
            <div className="flex min-h-48 items-center justify-center gap-3 text-blue-600" role="status">
              <div className="h-6 w-6 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
              Loading tickets...
            </div>
          ) : loadError ? (
            <p role="alert" className="py-12 text-center text-red-600">{loadError}</p>
          ) : filteredTickets.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-lg font-semibold text-slate-700">No tickets found</p>
              <p className="mt-2 text-sm text-slate-500">There are no tickets under this status.</p>
            </div>
          ) : (
            <TicketTable
              tickets={filteredTickets}
              drafts={drafts}
              errors={errors}
              savingId={savingId}
              onStatusChange={handleStatusChange}
              onSave={handleSave}
              onRetry={handleSave}/>
          )}
        </section>

        <footer className="mt-8 text-center text-sm text-slate-400">
          Support Ticket Management System
        </footer>

      </div>
    </main>
  )
}

export default App
