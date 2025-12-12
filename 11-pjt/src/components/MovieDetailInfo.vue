<template>
  <div class="detail-info">
    <h1>{{ movie.title }}</h1>
    <div class="rating">평점: ⭐ {{ movie.vote_average }}</div>
    <div class="release-date">개봉일: {{ movie.release_date || '정보 없음' }}</div>
    <p class="overview">{{ movie.overview }}</p>
  </div>
</template>

<script setup>
defineProps({
  movie: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.detail-info {
  text-align: left;
  padding: 20px;
}
.rating {
  font-size: 1.2rem;
  font-weight: bold;
  color: #f5c518;
  margin-bottom: 10px;
}
.overview {
  margin-top: 20px;
  line-height: 1.6;
  font-size: 1.1rem;
}
</style>
