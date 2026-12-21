# AI use

- Prompt goal: split BorrowBoard into a shared base and separate screen ownership so two team members can work in parallel.
- Phase 1 prompt: implement the shared store and verify that approval creates one active loan, past dates become overdue, returns reopen items, and browser storage survives a reload.
- During review, preserve completed loans for trust scoring and derive overdue from the active loan and local date.
- Verified in Edge with a fresh user and new items. Competing approvals produce one loan, past dates remain overdue until return, and refresh restores the saved records. A simulated quota error leaves the current state intact.
