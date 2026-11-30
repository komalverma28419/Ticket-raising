let tickets = [
  {
    id: 101,
    title: "Invoice PDF fails to download",
    status: "Open",
  },
  {
    id: 102,
    title: "Update billing contact",
    status: "In progress",
  },
  {
    id: 103,
    title: "Duplicate confirmation email",
    status: "Resolved",
  },
];

let hasFailedFirstSave = false;

// Fetch tickets API
export const getTickets = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...tickets]);
    }, 1500);
  });
};

// Update ticket API
export const updateTicketStatus = (id, newStatus) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {

      // First save intentionally fails
      if (!hasFailedFirstSave) {
        hasFailedFirstSave = true;
        reject(new Error("Failed to save. Please try again."));
        return;
      }

      // Successful save
      tickets = tickets.map((ticket) =>
        ticket.id === id
          ? { ...ticket, status: newStatus }
          : ticket
      );

      resolve([...tickets]);
    }, 1000);
  })
}
