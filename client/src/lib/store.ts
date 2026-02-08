import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { translations, Language } from './translations';
import { nanoid } from 'nanoid';

export interface Member {
  id: string;
  name: string;
  phone: string;
}

export interface Chit {
  id: string;
  name: string;
  monthlyAmount: number;
  totalMembers: number;
  startMonth: string; // YYYY-MM
  status: 'open' | 'closed';
  memberIds: string[];
}

export interface Payment {
  id: string;
  chitId: string;
  memberId: string;
  month: string; // YYYY-MM
  amount: number;
  paid: boolean;
  date?: string;
  notes?: string;
}

export interface Payout {
  id: string;
  chitId: string;
  memberId: string;
  month: string;
  amount: number;
  date: string;
  notes?: string;
}

interface AppState {
  language: Language;
  setLanguage: (lang: Language) => void;
  
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;

  members: Member[];
  addMember: (member: Omit<Member, 'id'>) => string;
  
  chits: Chit[];
  addChit: (chit: Omit<Chit, 'id' | 'status' | 'memberIds'>) => void;
  addMemberToChit: (chitId: string, memberId: string) => void;
  
  payments: Payment[];
  togglePayment: (chitId: string, memberId: string, month: string, amount: number) => void;
  
  payouts: Payout[];
  addPayout: (payout: Omit<Payout, 'id'>) => void;
  
  t: (key: keyof typeof translations['en']) => string;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),
      
      isAuthenticated: false,
      login: () => set({ isAuthenticated: true }),
      logout: () => set({ isAuthenticated: false }),

      members: [
        { id: '1', name: 'Ramesh', phone: '9876543210' },
        { id: '2', name: 'Sita', phone: '9876543211' },
        { id: '3', name: 'Ganesh', phone: '9876543212' },
      ],
      addMember: (member) => {
        const id = nanoid();
        set((state) => ({ members: [...state.members, { ...member, id }] }));
        return id;
      },
      
      chits: [
        { id: '1', name: 'Lakshmi Chit', monthlyAmount: 2000, totalMembers: 20, startMonth: '2025-01', status: 'open', memberIds: ['1', '2', '3'] }
      ],
      addChit: (chitData) => {
        const newChit: Chit = {
          ...chitData,
          id: nanoid(),
          status: 'open',
          memberIds: []
        };
        set((state) => ({ chits: [...state.chits, newChit] }));
      },
      addMemberToChit: (chitId, memberId) => {
        set((state) => ({
          chits: state.chits.map(c => 
            c.id === chitId 
              ? { ...c, memberIds: Array.from(new Set([...c.memberIds, memberId])) }
              : c
          )
        }));
      },
      
      payments: [
        { id: '1', chitId: '1', memberId: '1', month: '2025-01', amount: 2000, paid: true, date: '2025-01-05', notes: '' },
      ],
      togglePayment: (chitId, memberId, month, amount) => {
        set((state) => {
          const existingIndex = state.payments.findIndex(
            p => p.chitId === chitId && p.memberId === memberId && p.month === month
          );
          
          if (existingIndex >= 0) {
            const updatedPayments = [...state.payments];
            const existing = updatedPayments[existingIndex];
            updatedPayments[existingIndex] = {
              ...existing,
              paid: !existing.paid,
              date: !existing.paid ? new Date().toISOString().split('T')[0] : undefined
            };
            return { payments: updatedPayments };
          } else {
            const newPayment: Payment = {
              id: nanoid(),
              chitId,
              memberId,
              month,
              amount,
              paid: true,
              date: new Date().toISOString().split('T')[0],
            };
            return { payments: [...state.payments, newPayment] };
          }
        });
      },
      
      payouts: [],
      addPayout: (payout) => {
        set((state) => ({ payouts: [...state.payouts, { ...payout, id: nanoid() }] }));
      },
      
      t: (key) => {
        const lang = get().language;
        return translations[lang][key] || key;
      }
    }),
    {
      name: 'chitkhata-storage-v2',
    }
  )
);
