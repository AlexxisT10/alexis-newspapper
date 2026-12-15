<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { userAccess, adminAccess } from '@/constants.js'

const router = useRouter()

const authStore = useAuthStore()

const user = ref('')
const password = ref('')

console.log('authStore.currentUser: ', authStore.currentUser)

console.log('authStore: ', authStore)

const login = () => {
  if (
    (user.value === userAccess.user && password.value === userAccess.password) ||
    (user.value === adminAccess.user && password.value === adminAccess.password)
  ) {
    authStore.currentUser = {
      username: user.value,
      role: user.value === 'admin' ? 'admin' : 'user',
    }
    router.push({ name: 'news' })
  } else {
    alert('Incorrect user and/or password')
  }
}
</script>

<template>
  <h1>Login</h1>

  <form @submit.prevent="login">
    <div>
      <label for="user">User</label>
      <input id="user" v-model="user" required />
    </div>

    <div>
      <label for="password">Password</label>
      <input id="password" type="password" v-model="password" required />
    </div>

    <button type="submit">Acceso</button>
  </form>

  <div>Usuario actual: {{ authStore.currentUser }}</div>
</template>
