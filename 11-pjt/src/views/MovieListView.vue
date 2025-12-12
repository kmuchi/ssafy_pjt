<template>
  <div class="movie-list-view">
    <h1>전체 영화 목록</h1>
    <div class="grid-container">
      <MovieCard 
        v-for="movie in movies" 
        :key="movie.id" 
        :movie="movie" 
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import MovieCard from '../components/MovieCard.vue'
import { dummyMovies } from '../data/dummyMovies'

const movies = ref([])

// 환경변수에서 키 가져오기 (없으면 더미 사용)
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY

const fetchMovies = async () => {
  if (TMDB_API_KEY) {
    try {
      const response = await axios.get('https://api.themoviedb.org/3/movie/top_rated', {
        params: {
          api_key: TMDB_API_KEY,
          language: 'ko-KR',
          page: 1
        }
      })
      movies.value = response.data.results
    } catch (error) {
      console.error('API Error:', error)
      // alert("API 호출 실패. 더미 데이터를 사용합니다.")
      useDummyData()
    }
  } else {
    useDummyData()
  }
}

const useDummyData = () => {
  movies.value = dummyMovies
}

onMounted(() => {
  fetchMovies()
})
</script>

<style scoped>
.movie-list-view {
  padding: 20px;
}
.grid-container {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  justify-content: center;
  padding: 20px;
}

</style>
