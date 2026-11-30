# Support Ticket Dashboard

A responsive Support Ticket Dashboard built as part of the RSVR Technologies ReactJS Development Internship Assignment.

The application allows users to view support tickets, filter them by status, and update ticket statuses with error handling and retry functionality.

## Features

- Fetches tickets using a mock asynchronous API.
- Displays a loading state while fetching tickets.
- Filters tickets by All, Open, In progress, and Resolved.
- Allows users to update ticket statuses.
- Simulates a failure on the first save attempt.
- Displays an error message when the first save fails.
- Preserves the previously saved status after a failed save.
- Allows users to retry the save operation.
- Updates the ticket status after a successful retry.
- Displays an empty state when no tickets match the selected filter.
- Supports keyboard navigation and accessible controls.
- Responsive UI built with Tailwind CSS.

## Technologies Used

- React.js
- Vite
- JavaScript
- Tailwind CSS
- JavaScript Promises (Mock API)

## Project Setup

### Prerequisites
- Node.js
- npm

### Installation

1. Clone the repository:
   git clone https://github.com/komalverma28419/Ticket-raising
   

2. Navigate to the project directory:
   cd ticket-raising
   

3. Install dependencies:
   npm install
   

4. Start the development server:
   npm run dev
  

5. Open the local URL displayed in the terminal.

## Initial Ticket Data

| ID | Title | Status |
|---|---|---|
| 101 | Invoice PDF fails to download | Open |
| 102 | Update billing contact | In progress |
| 103 | Duplicate confirmation email | Resolved |

## How to Test the Failure and Retry Flow

1. Start the application.
2. Select a different status for any ticket.
3. Click the Save button.
4. The first save attempt intentionally fails and displays an error message.
5. The previously saved status remains unchanged.
6. Click the Retry button.
7. The retry succeeds and updates the ticket status.
8. Verify that the updated ticket appears under the correct status filter.

Note:The first-save failure simulation resets when the application is reloaded.

## AI Usage Disclosure

AI assistance was used for development guidance, code structuring, and debugging. The implementation and main functionality were manually reviewed and tested.

## Author

Developed as part of the RSVR Technologies ReactJS Development Internship Assignment.