import { createSlice } from '@reduxjs/toolkit'
import { storage } from '@/utils/storage'

const AUTH_STORAGE_KEY = 're_auth'

const getInitialAuthState = () => {
  const stored = storage.get(AUTH_STORAGE_KEY)

  if (stored?.token && stored?.user) {
    return {
      user: stored.user,
      token: stored.token,
      isAuthenticated: true,
    }
  }

  return {
    user: null,
    token: null,
    isAuthenticated: false,
  }
}

const authSlice = createSlice({
  name: 'auth',
  initialState: getInitialAuthState(),
  reducers: {
    setCredentials: (state, action) => {
      const { user, token } = action.payload
      state.user = user
      state.token = token
      state.isAuthenticated = true
      storage.set(AUTH_STORAGE_KEY, { user, token })
    },
    logout: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      storage.remove(AUTH_STORAGE_KEY)
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload }
      storage.set(AUTH_STORAGE_KEY, { user: state.user, token: state.token })
    },
  },
})

export const { setCredentials, logout, updateUser } = authSlice.actions
export default authSlice.reducer

export const selectAuth = (state) => state.auth
export const selectCurrentUser = (state) => state.auth.user
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated
export const selectUserRole = (state) => state.auth.user?.role
