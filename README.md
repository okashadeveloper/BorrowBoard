# BorrowBoard

Campus lending board. This checkout contains the shared Phase 1 base and the store contract for the Browse, My Stuff and Dashboard screens.

## Run

```sh
npm ci
npm run dev
```

Run `npm run build` for the type check and production build.

## Shared contract

Use `useBorrowBoard()` from `src/store/useBorrowBoard.ts`. Read the current user's ID and records from `state`. Use the store actions for writes and render the returned error message when an action fails.

- `addItem` takes a name, category and optional description or photo. The store sets the owner from the current user.
- `editItem` accepts a partial update of those same fields. Send an empty photo or description to clear it.
- `getTrustScore` returns the percentage of completed loans returned by their due date and the counts behind it. A score of `null` means there is no completed loan history.
- `getDashboardStats` counts active and overdue loans. It ranks current items by total loans and by current overdue loans.
- A pending request still permits other borrowers to request the item. Available-now filtering uses the absence of an active loan.
- The owner must mark an active loan returned before deleting its item. Completed loans stay in the borrower's history for trust scoring. Item rankings only include items still listed.
- `joinWaitlist` and `leaveWaitlist` are reserved for the waitlist phase.

The team shares the base on `main`. Okasha owns the store, layout and Browse on `feat/store-and-browse`. Anas owns My Stuff and Dashboard. Agree on contract changes together and run the Test Calculator flow across both branches before adding stretch features.
