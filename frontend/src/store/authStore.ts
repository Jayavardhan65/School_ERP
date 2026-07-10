import { create } from 'zustand'

export type UserRole =
  | 'Parent'
  | 'Admission Officer'
  | 'Operating Staff'
  | 'Admission Incharge'
  | 'Accounts'
  | 'Vice Principal'
  | 'Principal'

export interface User {
  id: string
  username: string
  name: string
  role: UserRole
  schoolId: string
  schoolName: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (role: UserRole) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (role: UserRole) => {
    const mockUsers: Record<UserRole, User> = {
      'Parent': {
        id: 'parent_1',
        username: 'parent_john',
        name: 'John Doe (Parent)',
        role: 'Parent',
        schoolId: 'school_1',
        schoolName: 'Greenwood International School',
      },
      'Admission Officer': {
        id: 'ao_1',
        username: 'ao_sarah',
        name: 'Sarah Jenkins (Admission Officer)',
        role: 'Admission Officer',
        schoolId: 'school_1',
        schoolName: 'Greenwood International School',
      },
      'Operating Staff': {
        id: 'os_1',
        username: 'os_mike',
        name: 'Mike Ross (Operating Staff)',
        role: 'Operating Staff',
        schoolId: 'school_1',
        schoolName: 'Greenwood International School',
      },
      'Admission Incharge': {
        id: 'incharge_1',
        username: 'incharge_clara',
        name: 'Clara Oswald (Admission Incharge)',
        role: 'Admission Incharge',
        schoolId: 'school_1',
        schoolName: 'Greenwood International School',
      },
      'Accounts': {
        id: 'accounts_1',
        username: 'accounts_harvey',
        name: 'Harvey Specter (Accounts Officer)',
        role: 'Accounts',
        schoolId: 'school_1',
        schoolName: 'Greenwood International School',
      },
      'Vice Principal': {
        id: 'vp_1',
        username: 'vp_donna',
        name: 'Donna Paulsen (Vice Principal)',
        role: 'Vice Principal',
        schoolId: 'school_1',
        schoolName: 'Greenwood International School',
      },
      'Principal': {
        id: 'principal_1',
        username: 'principal_jessica',
        name: 'Jessica Pearson (Principal)',
        role: 'Principal',
        schoolId: 'school_1',
        schoolName: 'Greenwood International School',
      },
    }

    set({ user: mockUsers[role], isAuthenticated: true })
  },
  logout: () => set({ user: null, isAuthenticated: false }),
}))
