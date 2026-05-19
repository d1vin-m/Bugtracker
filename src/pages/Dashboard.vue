<script setup>
import { useIssueStore } from '../stores/issueStore'
import { computed } from 'vue'

const store = useIssueStore()

const total = computed(() => store.issues.length)
const open = computed(() =>
  store.issues.filter(i => i.status === 'Open').length
)
const progress = computed(() =>
  store.issues.filter(i => i.status === 'In Progress').length
)
const resolved = computed(() =>
  store.issues.filter(i => i.status === 'Resolved').length
)
</script>

<template>
  <div>

    <div class="topbar">
      <div>
        <h1>Dashboard</h1>
        <p>System overview & bug intelligence</p>
      </div>

      <button>Track Your Bugs</button>
    </div>

    <div class="cards">

      <div class="card">
        <h2>{{ total }}</h2>
        <p>Total Bugs</p>
      </div>

      <div class="card pink">
        <h2>{{ open }}</h2>
        <p>Critical Issues</p>
      </div>

      <div class="card orange">
        <h2>{{ progress }}</h2>
        <p>Open Bugs</p>
      </div>

      <div class="card green">
        <h2>{{ resolved }}</h2>
        <p>Resolved</p>
      </div>

    </div>

    <div class="analytics">

      <div class="panel">
        <h3>Severity Breakdown</h3>

        <div class="bar">
          <span>Critical</span>
          <div class="line red"></div>
        </div>

        <div class="bar">
          <span>High</span>
          <div class="line orange"></div>
        </div>

        <div class="bar">
          <span>Medium</span>
          <div class="line yellow"></div>
        </div>

        <div class="bar">
          <span>Low</span>
          <div class="line green"></div>
        </div>

      </div>

      <div class="panel">
        <h3>Status Overview</h3>

        <div class="bar">
          <span>Open</span>
          <div class="line red"></div>
        </div>

        <div class="bar">
          <span>In Progress</span>
          <div class="line yellow"></div>
        </div>

        <div class="bar">
          <span>Fixed</span>
          <div class="line green"></div>
        </div>

      </div>

    </div>

  </div>
</template>

<style scoped>
.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
}

.topbar h1 {
  font-size: 64px;
  margin: 0;
  font-weight: 800;
  letter-spacing: -2px;
}

.topbar p {
  color: #64748b;
  margin-top: 8px;
}

.topbar button {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  border: none;
  color: white;
  padding: 14px 24px;
  border-radius: 16px;
  font-weight: 600;
  font-size: 15px;
  box-shadow: 0 10px 30px rgba(59,130,246,0.3);
}

.cards {
  display: grid;
  grid-template-columns: repeat(4, 2fr);
  gap: 20px;
  margin-bottom: 30px;
}

.card {
  background: linear-gradient(180deg, #07152e, #081a36);
  border: 1px solid rgba(255,255,255,0.05);
  border-radius: 24px;
  padding: 20px;
  min-height: 120px;

  display: flex;
  flex-direction: column;
  justify-content: center;

  box-shadow:
    0 0 0 1px rgba(255,255,255,0.02),
    0 20px 50px rgba(0,0,0,0.35);

  transition: 0.3s ease;
}

.card:nth-child(4){
  display: flex;
  width: 100%;
}

.card:nth-child(3){
  display: flex;
  width: 100%;
}

.card:hover {
  transform: translateY(-4px);
}

.card h2 {
  font-size: 64px;
  margin: 0;
  font-weight: 800;
}

.card p {
  color: #64748b;
  font-size: 16px;
  margin-top: 8px;
}

.card:nth-child(1) h2 {
  color: #60a5fa;
}

.card:nth-child(2) h2 {
  color: #ff3b7a;
}

.card:nth-child(3) h2 {
  color: #643e06;
}

.card:nth-child(4) h2 {
  color: #024b38;
}

.analytics {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.panel {
  background: linear-gradient(180deg, #07152e, #081a36);
  border-radius: 24px;
  padding: 28px;
  border: 1px solid rgba(255,255,255,0.05);

  box-shadow:
    0 20px 50px rgba(0,0,0,0.35);
}

.panel h3 {
  margin-top: 0;
  font-size: 32px;
  margin-bottom: 30px;
}

.bar {
  margin-bottom: 24px;
}

.bar span {
  display: block;
  margin-bottom: 10px;
  font-weight: 600;
}

.line {
  height: 10px;
  border-radius: 999px;
  position: relative;
}

.red {
  background: linear-gradient(90deg, #ff3b7a, #ff5f95);
  width: 80%;
}

.orange {
  background: linear-gradient(90deg, #ff9800, #ffb74d);
  width: 60%;
}

.yellow {
  background: linear-gradient(90deg, #ffd54f, #ffe082);
  width: 40%;
}

.green {
  background: linear-gradient(90deg, #00e5a8, #1de9b6);
  width: 30%;
}
</style>