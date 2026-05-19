
<script setup>
import { useAuthStore } from './stores/authStore'

const auth = useAuthStore()
</script>



<template>
  <div class="layout">

    <aside class="sidebar">

      <a class="logo">
        🐞 BugTrackr
      </a>

      <div class="section-title">
        NAVIGATION
      </div>

      <nav>
        <router-link to="/">Dashboard</router-link>
        <router-link to="/issues">Bug Tracker</router-link>
        <router-link to="/create">Create Issue</router-link>
      </nav>

      

      <div class="bottom">
        ⚙ Settings
      </div>

    </aside>

    <main class="content">
      <router-view />
    </main>

  </div>
</template> 

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
  background: #020817;
}

.sidebar {
  width: 250px;
  background: #020b1f;
  border-right: 1px solid #13203b;
  padding: 24px;
  display: flex;
  flex-direction: column;
}

.logo {
  font-size: 30px;
  font-weight: bold;
  margin-bottom: 40px;
  color: #60a5fa;
}

.section-title {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 20px;
  letter-spacing: 2px;
}

nav {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

nav a {
  padding: 14px;
  border-radius: 12px;
  color: #94a3b8;
  font-weight: 500;
  transition: 0.2s;
}

nav a:hover,
nav a.router-link-active {
  background: #0f172a;
  color: white;
}

.bottom {
  margin-top: auto;
  color: #94a3b8;
}

.content {
  flex: 1;
  padding: 30px;
}
</style>