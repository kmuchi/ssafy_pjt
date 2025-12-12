<template>
  <div class="review-search-view">
    <h1>영화 리뷰 검색</h1>
    <div class="search-box">
      <input 
        v-model="keyword" 
        @keyup.enter="performSearch" 
        placeholder="영화 제목을 입력하세요 (예: 아이언맨)"
      >
      <button @click="performSearch">검색</button>
    </div>

    <div class="results-grid" v-if="videos.length > 0">
      <YoutubeCard 
        v-for="video in videos" 
        :key="video.id.videoId" 
        :video="video"
        @click-video="openModal" 
      />
    </div>

    <YoutubeReviewModal 
      v-if="selectedVideoId" 
      :videoId="selectedVideoId" 
      @close="closeModal" 
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import YoutubeCard from '../components/YoutubeCard.vue'
import YoutubeReviewModal from '../components/YoutubeReviewModal.vue'

const keyword = ref('')
const videos = ref([])
const selectedVideoId = ref(null)

const performSearch = async () => {
    if (!keyword.value) return
    
    const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY
    if (!API_KEY) {
      alert('YouTube API 키가 설정되지 않았습니다. .env 파일을 확인해주세요.')
      return
    }

    try {
      const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
        params: {
          key: API_KEY,
          part: 'snippet',
          type: 'video',
          q: keyword.value + ' 영화 리뷰', // 검색어 뒤에 '영화 리뷰'를 붙여 정확도 향상
          maxResults: 10
        }
      })
      videos.value = response.data.items
      console.log('Search Results:', videos.value)
    } catch (error) {
      console.error('YouTube API Error:', error)
      alert('검색 중 오류가 발생했습니다. (API 키 할당량 초과 등)')
    }
}

const openModal = (video) => {
    selectedVideoId.value = video.id.videoId
}

const closeModal = () => {
    selectedVideoId.value = null
}
</script>

<style scoped>
.review-search-view {
  padding: 20px;
}
.search-box {
  margin-bottom: 30px;
  display: flex;
  justify-content: center;
  gap: 10px;
}
.search-box input {
  padding: 12px;
  width: 400px;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.search-box button {
  padding: 12px 24px;
  font-size: 1rem;
  background-color: #333;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.results-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  justify-items: center;
}
</style>
