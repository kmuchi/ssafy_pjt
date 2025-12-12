<template>
  <div class="home-view">
    <div class="hero">
      <h1>영화의 모든 것, <span class="highlight">MOVIES</span></h1>
      <p>최신 영화 정보와 생생한 리뷰를 한 곳에서</p>
      <div class="actions">
        <router-link to="/movies" class="btn primary">영화 목록 보기</router-link>
        <router-link to="/review-search" class="btn secondary">리뷰 검색하기</router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-view {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 80vh;
  background: linear-gradient(135deg, #1e2a38, #2d3e50);
  color: white;
  border-radius: 20px;
  margin: 20px;
}
.hero {
  text-align: center;
}
h1 {
  font-size: 3rem;
  margin-bottom: 20px;
}
.highlight {
  color: #42b883;
}
p {
  font-size: 1.2rem;
  margin-bottom: 40px;
  color: #a0a0a0;
}
.actions {
  display: flex;
  gap: 20px;
  justify-content: center;
}
.btn {
  padding: 15px 30px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
  transition: transform 0.2s;
}
.btn:hover {
  transform: translateY(-2px);
}
.btn.primary {
  background-color: #42b883;
  color: white;
}
.btn.secondary {
  background-color: transparent;
  border: 2px solid #42b883;
  color: #42b883;
}
</style>
