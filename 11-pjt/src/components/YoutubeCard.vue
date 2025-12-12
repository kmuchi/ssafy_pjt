<template>
  <div class="youtube-card" @click="$emit('click-video', video)">
    <div class="thumbnail-wrapper">
      <img :src="video.snippet.thumbnails.medium.url" :alt="video.snippet.title">
    </div>
    <div class="card-body">
      <p class="title" v-html="video.snippet.title"></p>
      <p class="channel">{{ video.snippet.channelTitle }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  video: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.youtube-card {
  width: 300px;
  cursor: pointer;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  background: white;
  transition: transform 0.2s;
}
.youtube-card:hover {
  transform: translateY(-5px);
}
.thumbnail-wrapper img {
  width: 100%;
  aspect-ratio: 16/9;
  object-fit: cover;
}
.card-body {
  padding: 10px;
}
.title {
  font-size: 0.95rem;
  font-weight: bold;
  margin: 0 0 5px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: #333;
}
.channel {
  font-size: 0.8rem;
  color: #666;
  margin: 0;
}
</style>
