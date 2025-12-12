<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <div class="wrapper">
      <nav>
        <RouterLink to="/">Home</RouterLink> |
        <RouterLink to="/movies">영화 목록</RouterLink> |
        <RouterLink to="/review-search">리뷰 검색</RouterLink> |
        <RouterLink to="/recommended">추천 영화</RouterLink>
      </nav>
    </div>
  </header>

  <main>
    <RouterView />
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
  padding: 20px 0;
  background-color: #ffffff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}
nav {
  width: 100%;
  font-size: 16px;
  text-align: center;
}
nav a {
  display: inline-block;
  padding: 0 1rem;
  text-decoration: none;
  color: #2c3e50;
  font-weight: 500;
  transition: color 0.2s;
}
nav a:hover {
  color: #42b883;
}
nav a.router-link-exact-active {
  color: #42b883;
  font-weight: bold;
}
main {
  text-align: center;
  min-height: 80vh;
}
</style>
