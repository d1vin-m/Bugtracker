<template>
  <nav class="nav">
    <div class="logo">🐞 Bug Trucking System</div>

    <div class="links">
      <router-link to="/">Dashboard</router-link>
      <router-link to="/issues">Issues</router-link>
      <router-link to="/create">Create Issue</router-link>
    </div>
  </nav>
</template>

<style scoped>
.nav {
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:15px 30px;
  background:#0f172a;
  color:white;
}

.logo {
  font-weight:700;
  letter-spacing:0.5px;
}

.links a {
  margin-left:20px;
  color:#cbd5e1;
  text-decoration:none;
  font-weight:500;
}

.links a.router-link-active {
  color:#38bdf8;
}
</style>