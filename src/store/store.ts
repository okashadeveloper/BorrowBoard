import { createSeed } from '../data/seed'
import { getTodayLocalYYYYMMDD, localDateOffset } from '../data/dates'
import type { BorrowBoardStore, StoreResult } from './contract'

const seed = createSeed()
const pending = (): StoreResult => ({ ok: false, error: 'Store implementation is on Part A.' })

export const borrowBoardStore: BorrowBoardStore = {
  getSnapshot: () => seed,
  subscribe: () => () => {},
  switchUser: pending,
  addUser: pending,
  addItem: pending,
  editItem: pending,
  deleteItem: pending,
  createRequest: pending,
  approveRequest: pending,
  declineRequest: pending,
  markReturned: pending,
  directLend: pending,
  joinWaitlist: pending,
  leaveWaitlist: pending,
  resetDemoData: pending,
  getTodayLocalYYYYMMDD: () => getTodayLocalYYYYMMDD(),
  isOverdue: dueDate => dueDate < getTodayLocalYYYYMMDD(),
  isDueSoon: (dueDate, days = 2) => dueDate >= getTodayLocalYYYYMMDD() && dueDate <= localDateOffset(days),
  getActiveLoanForItem: itemId => seed.loans.find(loan => loan.itemId === itemId && !loan.returnedAt),
  getItemStatus: itemId => {
    const loan = seed.loans.find(entry => entry.itemId === itemId && !entry.returnedAt)
    if (loan) return loan.dueDate < getTodayLocalYYYYMMDD() ? 'overdue' : 'lent'
    return seed.requests.some(request => request.itemId === itemId && request.status === 'pending') ? 'pending' : 'available'
  },
  getTrustScore: () => ({ score: null, returnedCount: 0, onTimeReturns: 0, lateReturns: 0 }),
  getDashboardStats: () => ({ activeLoans: 0, overdueLoans: 0, mostBorrowed: [], mostOverdue: [] }),
}
