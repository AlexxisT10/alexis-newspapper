<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { userAccess, adminAccess } from '@/constants.js'

const router = useRouter()

const user = ref('')
const password = ref('')

const login = () => {
  if (user.value === userAccess.user && password.value === userAccess.password) {
    router.push({ name: 'user-dashboard' })
  } else if (user.value === adminAccess.user && password.value === adminAccess.password) {
    router.push({ name: 'admin-dashboard' })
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
</template>
