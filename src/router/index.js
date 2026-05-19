import { createRouter, createWebHistory } from 'vue-router'

import Dashboard from '../pages/Dashboard.vue'
import IssueList from '../pages/IssueList.vue'
import IssueDetail from '../pages/IssueDetail.vue'
import CreateIssue from '../pages/CreateIssue.vue'

import Login from '../pages/Login.vue'
import Signup from '../pages/Signup.vue'

const routes = [
  { path: '/', component: Dashboard },
  { path: '/issues', component: IssueList },
  { path: '/issues/:id', component: IssueDetail },
  { path: '/create', component: CreateIssue },

  { path: '/login', component: Login },
  { path: '/signup', component: Signup }
]

export default createRouter({
  history: createWebHistory(),
  routes
})