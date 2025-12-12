# 🎬 Vue 영화 SPA

Vue 3를 활용한 영화 정보 Single Page Application입니다.

## 📋 프로젝트 개요

| 항목 | 내용 |
|------|------|
| **프로젝트명** | Vue를 활용한 SPA 구성 기초 |
| **진행일자** | 2025.12.12 |
| **기술 스택** | Vue 3, Vite, Vue Router, Axios |

## ✨ 주요 기능

### 기능적 요구사항
- **F01**: 최고 평점 영화 조회 - 평점 순으로 정렬된 영화 목록 페이지
- **F02**: 영화 상세 정보 조회 - 특정 영화의 상세 정보 페이지
- **F03**: 영화 예고편 조회 - 모달 UI를 통한 예고편 재생 (YouTube API)
- **F04**: 영화 리뷰 영상 검색 - 영화 제목으로 리뷰 영상 검색 (YouTube API)
- **F05**: 영화 리뷰 영상 조회 - 모달 UI를 통한 리뷰 영상 재생

### 비기능적 요구사항
- **NF01**: Git을 활용한 프로젝트 관리
- **NF02**: API Key를 `.env` 파일로 관리하여 보안 유지

## 🗂️ 프로젝트 구조

```
vue-spa/
├── public/
│   └── images/          # 로컬 포스터 이미지
├── src/
│   ├── components/      # 재사용 컴포넌트
│   │   ├── MovieCard.vue
│   │   ├── MovieDetailInfo.vue
│   │   ├── YoutubeCard.vue
│   │   ├── YoutubeTrailerModal.vue
│   │   └── YoutubeReviewModal.vue
│   ├── views/           # 페이지 컴포넌트
│   │   ├── HomeView.vue
│   │   ├── MovieListView.vue
│   │   ├── MovieDetailView.vue
│   │   ├── ReviewSearchView.vue
│   │   └── RecommendedView.vue
│   ├── router/          # 라우터 설정
│   ├── data/            # 더미 데이터
│   ├── App.vue
│   └── main.js
├── .env                 # 환경 변수 (API 키)
└── package.json
```

## 🔗 라우터 구성

| URL | 컴포넌트 | 역할 |
|-----|----------|------|
| `/` | HomeView | 메인 페이지 |
| `/movies` | MovieListView | 전체 영화 목록 |
| `/:movieId` | MovieDetailView | 영화 상세 정보 |
| `/review-search` | ReviewSearchView | 유튜브 리뷰 검색 |
| `/recommended` | RecommendedView | 추천 영화 (도전 과제) |

## 🚀 실행 방법

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build
```

## ⚙️ 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 API 키를 입력하세요:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
VITE_YOUTUBE_API_KEY=your_youtube_api_key_here
```

> ⚠️ `.env` 파일은 Git에 커밋하지 마세요!

## 📦 사용 라이브러리

- **Vue 3**: 프론트엔드 프레임워크
- **Vue Router 4**: SPA 라우팅
- **Axios**: HTTP 클라이언트
- **Vite**: 빌드 도구

