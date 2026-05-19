import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user')) || null
  }),

  actions: {
    login(email, password) {
      const users = JSON.parse(localStorage.getItem('users')) || []

      const found = users.find(
        u => u.email === email && u.password === password
      )

      if (!found) {
        return { success: false, message: 'Invalid credentials' }
      }

      this.user = found
      localStorage.setItem('user', JSON.stringify(found))

      return { success: true }
    },

    signup(name, email, password) {
      const users = JSON.parse(localStorage.getItem('users')) || []

      const exists = users.find(u => u.email === email)
      if (exists) {
        return { success: false, message: 'User already exists' }
      }

      const newUser = { id: Date.now(), name, email, password }

      users.push(newUser)
      localStorage.setItem('users', JSON.stringify(users))

      this.user = newUser
      localStorage.setItem('user', JSON.stringify(newUser))

      return { success: true }
    },

    logout() {
      this.user = null
      localStorage.removeItem('user')
    }
  }
})