import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// Autenticação SIMULADA (só para testar as rotas). Não há servidor nem palavra-passe.
export const useAuthStore = defineStore('auth', () => {
  const user = ref(readUser())
  const isAuthenticated = computed(() => user.value !== null)

  function login() {
    user.value = { name: 'Utilizador de teste' }
    save()
  }

  function logout() {
    user.value = null
    save()
  }

  function save() {
    try {
      if (user.value) localStorage.setItem('rumo-user', JSON.stringify(user.value))
      else localStorage.removeItem('rumo-user')
    } catch {
      /* se o localStorage falhar, a sessão só dura até recarregar a página */
    }
  }

  return { user, isAuthenticated, login, logout }
})

function readUser() {
  try {
    return JSON.parse(localStorage.getItem('rumo-user')) ?? null
  } catch {
    return null
  }
}