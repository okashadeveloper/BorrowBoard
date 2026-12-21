export const categories = ['Electronics', 'Books', 'Lab Gear', 'Stationery', 'Sports', 'Other'] as const
export type Category = typeof categories[number]
export type RequestStatus = 'pending' | 'approved' | 'declined'
export type ComputedItemStatus = 'available' | 'pending' | 'lent' | 'overdue'

export interface User {
  id: string
  name: string
  campusTag?: string
}

export interface Item {
  id: string
  name: string
  category: Category
  ownerId: string
  description?: string
  photoDataUrl?: string
  createdAt: string
}

export interface BorrowRequest {
  id: string
  itemId: string
  borrowerId: string
  dueDate: string
  note?: string
  status: RequestStatus
  createdAt: string
}

export interface Loan {
  id: string
  itemId: string
  requestId?: string
  ownerId: string
  borrowerId: string
  dueDate: string
  lentAt: string
  returnedAt?: string
}

export interface WaitlistEntry {
  id: string
  itemId: string
  userId: string
  createdAt: string
}

export interface AppState {
  currentUserId: string
  users: User[]
  items: Item[]
  requests: BorrowRequest[]
  loans: Loan[]
  waitlist: WaitlistEntry[]
}
