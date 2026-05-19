<template>
  <div>

    <h1>Bug Tracker</h1>

    <div class="table">

      <div class="header">
        <span>BUG</span>
        <span>STATUS</span>
        <span>DATE</span>
      </div>

      <div
        class="row"
        v-for="issue in store.issues"
        :key="issue.id"
        @click="router.push('/issues/' + issue.id)"
      >

        <div>
          <h3>{{ issue.title }}</h3>
          <p>{{ issue.description }}</p>
        </div>

        <div>
          <span class="status">
            {{ issue.status }}
          </span>
        </div>

        <div>{{ issue.createdAt }}</div>

      </div>

    </div>

  </div>
</template>

<script setup>
import { useIssueStore } from '../stores/issueStore'
import { useRouter } from 'vue-router'

const store = useIssueStore()
const router = useRouter()
</script>

<style scoped>
.table {
  background:#07142d;
  border:1px solid #13203b;
  border-radius:22px;
  overflow:hidden;
}

.header,
.row {
  display:grid;
  grid-template-columns:2fr 1fr 1fr;
  padding:20px;
  align-items:center;
}

.header {
  background:#081226;
  color:#64748b;
  font-size:12px;
}

.row {
  border-top:1px solid #13203b;
  cursor:pointer;
}

.row:hover {
  background:#0b1730;
}

.row h3 {
  margin:0;
}

.row p {
  color:#64748b;
}

.status {
  background:#13203b;
  padding:8px 14px;
  border-radius:20px;
}
</style>