<script setup>
import { ref } from 'vue'
import { userAccess, adminAccess } from '@/constants.js'

const user = ref('')
const password = ref('')

const login = () => {
  if (user.value === userAccess.user && password.value === userAccess.password) {
    console.log('User Access')
  } else if (user.value === adminAccess.user && password.value === adminAccess.password) {
    console.log('Admin Access')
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
