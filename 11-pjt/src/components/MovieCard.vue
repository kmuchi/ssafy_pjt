<template>
  <div class="movie-card" @click="goToDetail">
    <img 
      :src="imageUrl" 
      :alt="movie.title" 
      class="poster"
      @error="handleError"
    >
    <div class="card-body">
      <h3>{{ movie.title }}</h3>
      <p>⭐ {{ movie.vote_average }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';

// 부모에게서 movie 객체를 받음
const props = defineProps({
  movie: {
    type: Object,
    required: true
  }
})

const router = useRouter()

const imageUrl = computed(() => {
  if (props.movie.poster_path.startsWith('/images/')) {
    return props.movie.poster_path
  }
  return `https://image.tmdb.org/t/p/w500${props.movie.poster_path}`
})

const handleError = (e) => {
  e.target.src = '/images/parasite.jpg' //fallback
}

const goToDetail = () => {
  router.push(`/${props.movie.id}`)
}
</script>

<style scoped>
.movie-card {
  width: 200px;
  cursor: pointer;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
  background: white;
  color: black;
}
.movie-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}
.poster {
  width: 100%;
  height: 300px;
  object-fit: cover;
}
.card-body {
  padding: 10px;
}
.card-body h3 {
  font-size: 1rem;
  margin: 5px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
