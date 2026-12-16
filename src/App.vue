<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from './stores/authStore'

const router = useRouter()
const auth = useAuthStore()

const links = [
  { name: 'home', label: 'Início' },
  { name: 'check-in', label: 'Check-in' },
  { name: 'session', label: 'Sessão' },
  { name: 'create-room', label: 'Criar sala' },
  { name: 'room', label: 'Sala' },
  { name: 'calendar', label: 'Calendário' },
  { name: 'profile', label: 'Perfil' },
]

// Login simulado, só para poderes ver as páginas privadas
function login() {
  auth.login()
  router.push({ name: 'home' })
}

function logout() {
  auth.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="layout">
    <aside v-if="auth.isAuthenticated" class="sidebar">
      <h1 class="logo">Rumo</h1>

      <nav>
        <RouterLink v-for="l in links" :key="l.name" :to="{ name: l.name }">
          {{ l.label }}
        </RouterLink>
      </nav>

      <button class="auth-btn" @click="logout">Terminar sessão</button>
    </aside>

    <main class="content">
      <!-- sem sessão: ecrã mínimo com o botão de login simulado e os links públicos -->
      <div v-if="!auth.isAuthenticated" class="public-bar">
        <button class="auth-btn" @click="login">Simular login</button>
        <RouterLink :to="{ name: 'login' }">Login</RouterLink>
        <RouterLink :to="{ name: 'register' }">Registo</RouterLink>
      </div>

      <RouterView />
    </main>
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: Inter, Arial, sans-serif;
  background: #f5f7f6;
  color: #2b3a42;
}
.layout {
  display: flex;
  min-height: 100vh;
}
.sidebar {
  width: 240px;
  padding: 24px 16px;
  background: #ffffff;
  border-right: 1px solid #dce8ec;
  display: flex;
  flex-direction: column;
}
.logo {
  margin: 0 0 24px;
  color: #44707e;
}
nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}
nav a {
  padding: 10px 12px;
  border-radius: 12px;
  color: #2b3a42;
  text-decoration: none;
}
nav a:hover {
  background: #dce8ec;
}
nav a.router-link-exact-active {
  background: #dce8ec;
  color: #44707e;
  font-weight: 600;
}
.auth-btn {
  padding: 10px 14px;
  border: 0;
  border-radius: 12px;
  background: #44707e;
  color: #ffffff;
  cursor: pointer;
}
.public-bar {
  display: flex;
  gap: 16px;
  align-items: center;
  margin-bottom: 24px;
}
.public-bar a {
  color: #44707e;
}
.content {
  flex: 1;
  padding: 32px;
}
</style>