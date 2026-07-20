import api from './api'
import { DEMO_USERS } from '@/data/roles'

const TOKEN_KEY = 'abheepay_token'
const USER_KEY = 'abheepay_user'

/**
 * login
 * Real call: POST /auth/login → { token, user: { name, email, role, permissions } }
 *
 * Until the backend endpoint exists, falls back to DEMO_USERS so the
 * login flow, RBAC redirects, and dashboards can all be built/tested
 * end-to-end. Swap the fallback out once /auth/login is live —
 * the return shape below is already what the real call should produce.
 */
export async function login({ email, password }) {
  try {
    const { data } = await api.post('/auth/login', { email, password })
    return data // { token, user }
  } catch (err) {
    // Backend not available yet — use demo credentials instead.
    const match = DEMO_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    )
    if (!match) {
      throw new Error('Invalid email or password.')
    }
    const { password: _pw, ...user } = match
    return { token: `demo-token-${user.role.toLowerCase()}`, user }
  }
}

export function saveSession({ token, user }) {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function loadSession() {
  const token = localStorage.getItem(TOKEN_KEY)
  const rawUser = localStorage.getItem(USER_KEY)
  if (!token || !rawUser) return null
  try {
    return { token, user: JSON.parse(rawUser) }
  } catch {
    return null
  }
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}
