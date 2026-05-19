import { defineStore } from 'pinia'

export const useIssueStore = defineStore('issues', {
  state: () => ({
    issues: JSON.parse(localStorage.getItem('issues')) || []
  }),

  actions: {
    save() {
      localStorage.setItem('issues', JSON.stringify(this.issues))
    },

    addIssue(issue) {
      this.issues.push({
        id: Date.now(),
        title: issue.title,
        description: issue.description,
        priority: issue.priority,
        status: 'Open',
        comments: [],
        createdAt: new Date().toLocaleString()
      })
      this.save()
    },

    updateStatus(id, status) {
      const issue = this.issues.find(i => i.id == id)
      if (issue) issue.status = status
      this.save()
    },

    deleteIssue(id) {
      this.issues = this.issues.filter(i => i.id != id)
      this.save()
    },

    addComment(id, comment) {
      const issue = this.issues.find(i => i.id == id)
      if (issue) {
        issue.comments.push({
          text: comment,
          date: new Date().toLocaleString()
        })
      }
      this.save()
    }
  }
})