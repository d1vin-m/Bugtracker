<script setup>
import { ref } from 'vue'
import { useIssueStore } from '../stores/issueStore'
import { useRouter } from 'vue-router'

const store = useIssueStore()
const router = useRouter()

const title = ref('')
const description = ref('')
const priority = ref('Medium')

function submit() {
  store.addIssue({
    title: title.value,
    description: description.value,
    priority: priority.value
  })

  router.push('/issues')
}
</script>

<template>
  <div>

    <h1>Submit Bug</h1>

    <div class="form">

      <input v-model="title" placeholder="Bug title" />

      <textarea
        v-model="description"
        placeholder="Describe the issue..."
      ></textarea>

      <select v-model="priority">
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button @click="submit">
        Submit Bug
      </button>

    </div>

  </div>
</template>

<style scoped>
.form {
  background:white;
  padding:30px;
  border-radius:20px;
  max-width:600px;
}

input,
textarea,
select {
  width:100%;
  padding:14px;
  margin-bottom:16px;
  border:none;
  background:#f3f4f6;
  border-radius:12px;
}

textarea {
  min-height:140px;
}

button {
  background:#ff3d81;
  color:white;
  border:none;
  padding:14px 24px;
  border-radius:12px;
  font-weight:600;
}
</style>