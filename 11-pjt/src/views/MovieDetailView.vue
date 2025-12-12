<template>
  <div class="movie-detail-view" v-if="movie">
    <div class="detail-container">
      <div class="poster-section">
        <img :src="posterUrl" :alt="movie.title">
      </div>
      <div class="info-section">
        <MovieDetailInfo :movie="movie" />
        <button @click="openTrailer" class="trailer-btn">예고편 보기</button>
      </div>
    </div>
    
    <YoutubeTrailerModal 
      v-if="showModal" 
      :videoUrl="trailerUrl" 
      @close="closeModal" 
    />
  </div>
  <div v-else class="loading">
    로딩중...
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import MovieDetailInfo from '../components/MovieDetailInfo.vue'
import YoutubeTrailerModal from '../components/YoutubeTrailerModal.vue'
import { dummyMovies } from '../data/dummyMovies'

const route = useRoute()
const movie = ref(null)
const showModal = ref(false)
const trailerUrl = ref('')
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY
const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY

const posterUrl = computed(() => {
  if (!movie.value) return ''
  if (movie.value.poster_path.startsWith('/images/')) {
    return movie.value.poster_path
  }
  return `https://image.tmdb.org/t/p/w500${movie.value.poster_path}`
})

const fetchMovieDetail = async (id) => {
  // 실제 API 키가 있어도, 상세 API 엔드포인트 구현은 생략하고 
  // TMDB API 구조와 유사한 더미 데이터를 사용하여 화면을 구성합니다.
  
  // 더미 데이터에서 ID로 영화 찾기
  const found = dummyMovies.find(m => m.id == id)
  if (found) {
    movie.value = found
  } else {
    // 못 찾으면 첫 번째 영화라도 보여줌 (에러 방지)
    movie.value = dummyMovies[0]
  }
}

const openTrailer = async () => {
    if (!movie.value) return

    // 1. YouTube API 키 확인
    if (!YOUTUBE_API_KEY) {
      alert("YouTube API 키가 없습니다. .env를 확인해주세요.")
      // 키가 없으면 그냥 고정 영상 보여주기 (fallback)
      trailerUrl.value = 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      showModal.value = true
      return
    }

    try {
      // 2. 영화 제목 + "공식 예고편"으로 검색
      // "official trailer"를 붙여도 좋지만, 한국어 제목이므로 "예고편" 사용
      const query = `${movie.value.title} 공식 예고편`
      
      const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
        params: {
          key: YOUTUBE_API_KEY,
          part: 'snippet',
          type: 'video',
          q: query,
          maxResults: 1
        }
      })

      // 3. 결과가 있으면 첫 번째 영상의 ID 사용
      if (response.data.items && response.data.items.length > 0) {
        const videoId = response.data.items[0].id.videoId
        trailerUrl.value = `https://www.youtube.com/embed/${videoId}`
      } else {
        // 검색 결과 없으면 fallback
        alert("예고편을 찾을 수 없어 기본 영상을 재생합니다.")
        trailerUrl.value = 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      }
      
      showModal.value = true

    } catch (error) {
      console.error("Trailer Fetch Error:", error)
      alert("예고편 로딩 중 오류 발생. (API 한도 초과 등)")
      trailerUrl.value = 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      showModal.value = true
    }
}

const closeModal = () => {
    showModal.value = false
    trailerUrl.value = ''
}

onMounted(() => {
    fetchMovieDetail(route.params.movieId)
})
</script>

<style scoped>
.movie-detail-view {
  padding: 40px;
  max-width: 1000px;
  margin: 0 auto;
}
.detail-container {
  display: flex;
  gap: 40px;
  flex-wrap: wrap;
}
.poster-section img {
  width: 350px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}
.info-section {
  flex: 1;
  min-width: 300px;
}
.trailer-btn {
  margin-top: 20px;
  padding: 12px 24px;
  font-size: 1rem;
  background-color: #e50914;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
}
.trailer-btn:hover {
  background-color: #b2070f;
}
</style>
