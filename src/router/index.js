import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import CheckInView from '../views/CheckInView.vue'
import ProfileView from '../views/ProfileView.vue'
import CreateRoomView from '../views/CreateRoomView.vue'
import SessionView from '../views/SessionView.vue'
import RegisterView from '../views/RegisterView.vue'
import CalendarView from '../views/CalendarView.vue'
import LoginView from '../views/LoginView.vue'
import RoomView from '../views/RoomView.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/check-in', name: 'check-in', component: CheckInView },
    { path: '/profile', name: 'profile', component: ProfileView },
    { path: '/create-room', name: 'create-room', component: CreateRoomView },
    { path: '/session', name: 'session', component: SessionView },
    { path: '/register', name: 'register', component: RegisterView },
    { path: '/calendar', name: 'calendar', component: CalendarView },
    { path: '/login', name: 'login', component: LoginView },
    { path: '/room/:code?', name: 'room', component: RoomView },
  ],
})

export default router
