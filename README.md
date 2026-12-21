# BorrowBoard

Campus lending board. Okasha's Part A includes Browse, user switching, light/dark mode, item photos, borrow requests, the waitlist, and the shared lending store.

## Run

```sh
npm ci
npm run dev
```

Run `npm run build` for the type check and production build. For a static host, publish the resulting `dist` directory. Hash routes work without server rewrites.

## Shared contract

Use `useBorrowBoard()` from `src/store/useBorrowBoard.ts`. Read the current user's ID and records from `state`. Use the store actions for writes and render the returned error message when an action fails.

- `addItem` takes a name, category and optional description or photo. The store sets the owner from the current user.
- `editItem` accepts a partial update of those same fields. Send an empty photo or description to clear it.
- `getTrustScore` returns the percentage of completed loans returned by their due date and the counts behind it. A score of `null` means there is no completed loan history.
- `getDashboardStats` counts active and overdue loans. It ranks current items by total loans and by current overdue loans.
- A pending request still permits other borrowers to request the item. Available-now filtering uses the absence of an active loan.
- The owner must mark an active loan returned before deleting its item. Completed loans stay in the borrower's history for trust scoring. Item rankings only include items still listed.
- The waitlist is first in, first out. Eligible users can join while an item is lent out or overdue, then leave at any time. When the item returns, the first person sees **Your turn to request** on Browse. Approving or declining a user's request removes their place in that item's queue.
- Photos are compressed to JPEG with a longest side of at most 320 pixels. Browser storage errors leave the previous item data intact.

The team shares the base on `main`. Okasha owns the store, layout and Browse on `feat/store-and-browse`. Anas owns My Stuff and Dashboard. Agree on contract changes together and run the Test Calculator flow across both branches before adding stretch features.

See [DEMO.md](DEMO.md) for the two-minute walkthrough and the fresh-browser checklist.
