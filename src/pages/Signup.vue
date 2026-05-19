<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/authStore'
import { useRouter } from 'vue-router'

const name = ref('')
const email = ref('')
const password = ref('')

const auth = useAuthStore()
const router = useRouter()

function signup() {
  const res = auth.signup(name.value, email.value, password.value)

  if (!res.success) {
    alert(res.message)
    return
  }

  router.push('/')
}
</script>

<template>
  <div class="auth">

    <div class="card">
      <h1>Sign Up</h1>

      <input v-model="name" placeholder="Name" />
      <input v-model="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Password" />

      <button @click="signup">Create Account</button>

      <p>
        Already have an account?
        <router-link to="/login">Login</router-link>
      </p>
    </div>

  </div>
</template>

<style scoped>
.auth {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #020817;
}

.card {
  width: 350px;
  background: #07152e;
  padding: 30px;
  border-radius: 20px;
  border: 1px solid #13203b;
}

h1 {
  color: white;
}

input {
  width: 100%;
  margin-top: 15px;
  padding: 12px;
  border-radius: 10px;
  border: none;
  background: #0b1730;
  color: white;
}

button {
  width: 100%;
  margin-top: 20px;
  padding: 12px;
  border: none;
  border-radius: 10px;
  background: #00e5a8;
  color: black;
  font-weight: bold;
  cursor: pointer;
}

p {
  margin-top: 15px;
  color: #64748b;
  text-align: center;
}
</style>