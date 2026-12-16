<script setup>
import { useAuthStore } from '../stores/authStore'

const auth = useAuthStore()

// Atalhos para as outras rotas (RouterLink com o nome da rota)
const shortcuts = [
  { name: 'check-in', title: 'Fazer check-in', text: 'Diz como te sentes hoje.' },
  { name: 'session', title: 'Começar uma sessão', text: 'Escolhe o tempo de estudo e de pausa.' },
  { name: 'create-room', title: 'Criar sala', text: 'Estuda ao mesmo tempo que os teus amigos.' },
  { name: 'calendar', title: 'Calendário', text: 'Aulas, entregas, exames e sessões.' },
  { name: 'profile', title: 'Perfil', text: 'Os teus pontos e a tua streak.' },
]
</script>

<template>
    <h1>Olá, {{ auth.user?.name ?? 'estudante' }}</h1>
    <p class="subtitle">O que queres fazer hoje?</p>

   </template>

<style scoped>

</style>