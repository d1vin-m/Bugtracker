<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useIssueStore } from '../stores/issueStore'
import { ref, computed } from 'vue'

const route = useRoute()
const router = useRouter()
const store = useIssueStore()

const issue = computed(() =>
  store.issues.find(i => i.id == route.params.id)
)

const comment = ref('')

function addComment() {
  if (!comment.value || !issue.value) return

  store.addComment(issue.value.id, comment.value)
  comment.value = ''
}

function deleteIssue() {
  if (!issue.value) return

  if (confirm('Delete this issue?')) {
    store.deleteIssue(issue.value.id)
    router.push('/issues')
  }
}
</script>

<template>
  <div class="container" v-if="issue">

    <div class="header">
      <h1>{{ issue.title }}</h1>

      <div class="actions">
        <select v-model="issue.status" @change="store.save()">
          <option>Open</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>

        <button class="danger" @click="deleteIssue">
          Delete
        </button>
      </div>
    </div>

    <p class="desc">{{ issue.description }}</p>

    <div class="meta">
      <span>Priority: {{ issue.priority }}</span>
      <span>Created: {{ issue.createdAt }}</span>
    </div>

    <hr />

    <h3>Comments</h3>

    <div class="comments">
      <div v-for="c in issue.comments" :key="c.date" class="comment">
        {{ c.text }}
        <small>{{ c.date }}</small>
      </div>
    </div>

    <div class="add-comment">
      <input v-model="comment" placeholder="Write a comment..." />
      <button @click="addComment">Add</button>
    </div>

  </div>
</template>

<style scoped>
.header {
  display:flex;
  justify-content:space-between;
  align-items:center;
}

.actions {
  display:flex;
  gap:10px;
}

select, button, input {
  padding:8px;
  border-radius:8px;
  border:1px solid #ddd;
}

.danger {
  background:#ef4444;
  color:white;
  border:none;
}

.desc {
  margin-top:10px;
  font-size:16px;
}

.meta {
  display:flex;
  gap:20px;
  margin:10px 0;
  color:gray;
}

.comments {
  margin-top:10px;
}

.comment {
  background:#f3f4f6;
  padding:10px;
  border-radius:8px;
  margin-bottom:8px;
}

.add-comment {
  display:flex;
  gap:10px;
  margin-top:10px;
}
</style>