import { defineStore } from 'pinia'
import { ref } from 'vue'

const useAuthStore = defineStore('auth', () => {
  const currentUser = ref({
    username: 'Marcos',
    role: 'user',
  })

  return { currentUser }
})

export { useAuthStore }
