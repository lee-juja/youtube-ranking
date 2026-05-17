(function () {
  "use strict";

  const MAX_RESULTS = 100;
  const MAX_CANDIDATE_IDS = 180;
  const PAGE_SIZE = 50;
  const GROUP_SIZE = 10;
  const COUPANG_ADS = [
    '<a href="https://link.coupang.com/a/enhaWn" target="_blank" referrerpolicy="unsafe-url"><img src="https://ads-partners.coupang.com/banners/980294?subId=&traceId=V0-301-7e6e8eb8ddfa1bfb-I980294&w=200&h=200" alt=""></a>',
    '<a href="https://link.coupang.com/a/enhdcJ" target="_blank" referrerpolicy="unsafe-url"><img src="https://ads-partners.coupang.com/banners/980301?subId=&traceId=V0-301-5f9bd61900e673c0-I980301&w=200&h=200" alt=""></a>',
    '<a href="https://link.coupang.com/a/enhe53" target="_blank" referrerpolicy="unsafe-url"><img src="https://ads-partners.coupang.com/banners/801239?subId=&traceId=V0-301-371ae01f4226dec2-I801239&w=200&h=200" alt=""></a>',
    '<a href="https://link.coupang.com/a/enhhWj" target="_blank" referrerpolicy="unsafe-url"><img src="https://ads-partners.coupang.com/banners/810820?subId=&traceId=V0-301-5a8c79a76485eb21-I810820&w=200&h=200" alt=""></a>'
  ];

  const categories = [
    { id: "all", label: "전체 급상승", query: "대한민국 인기 영상" },
    { id: "food", label: "음식", query: "한국 음식 맛집 먹거리" },
    { id: "mukbang", label: "먹방", query: "먹방 한국" },
    { id: "cooking", label: "요리", query: "요리 레시피 집밥" },
    { id: "restaurant", label: "맛집", query: "맛집 추천 서울 부산" },
    { id: "streetfood", label: "길거리 음식", query: "길거리 음식 시장" },
    { id: "cafe", label: "카페/디저트", query: "카페 디저트 베이커리" },
    { id: "studio", label: "스튜디오", query: "스튜디오 방송 토크쇼" },
    { id: "podcast", label: "팟캐스트", query: "팟캐스트 인터뷰 토크" },
    { id: "sports", label: "스포츠", query: "스포츠 축구 야구 농구" },
    { id: "baseball", label: "야구", query: "KBO 야구 하이라이트" },
    { id: "football", label: "축구", query: "축구 K리그 국가대표" },
    { id: "basketball", label: "농구", query: "농구 KBL NBA" },
    { id: "golf", label: "골프", query: "골프 레슨 경기" },
    { id: "camping", label: "캠핑", query: "캠핑 차박 백패킹" },
    { id: "backpacking", label: "백패킹", query: "백패킹 등산 캠핑" },
    { id: "fishing", label: "낚시", query: "낚시 바다 민물" },
    { id: "travel", label: "여행", query: "국내 여행 해외 여행" },
    { id: "koreatravel", label: "국내여행", query: "국내여행 가볼만한곳" },
    { id: "overseas", label: "해외여행", query: "해외여행 브이로그" },
    { id: "game", label: "게임", query: "게임 플레이 공략" },
    { id: "mobilegame", label: "모바일게임", query: "모바일 게임" },
    { id: "esports", label: "e스포츠", query: "e스포츠 롤 LCK" },
    { id: "music", label: "음악", query: "KPOP 음악" },
    { id: "idol", label: "아이돌", query: "아이돌 KPOP 무대" },
    { id: "dance", label: "커버댄스", query: "KPOP 커버댄스" },
    { id: "cover", label: "커버송", query: "커버송 노래" },
    { id: "beauty", label: "뷰티", query: "뷰티 메이크업" },
    { id: "skincare", label: "스킨케어", query: "스킨케어 화장품" },
    { id: "fashion", label: "패션", query: "패션 룩북 코디" },
    { id: "lookbook", label: "룩북", query: "룩북 패션" },
    { id: "tech", label: "테크", query: "테크 IT 리뷰" },
    { id: "phone", label: "스마트폰", query: "스마트폰 리뷰" },
    { id: "computer", label: "컴퓨터", query: "컴퓨터 노트북 조립" },
    { id: "ai", label: "AI", query: "인공지능 AI 사용법" },
    { id: "car", label: "자동차", query: "자동차 리뷰 시승기" },
    { id: "ev", label: "전기차", query: "전기차 리뷰" },
    { id: "bike", label: "바이크", query: "오토바이 바이크" },
    { id: "movie", label: "영화/애니", query: "영화 애니메이션 리뷰" },
    { id: "drama", label: "드라마", query: "드라마 리뷰 명장면" },
    { id: "entertainment", label: "예능", query: "예능 하이라이트" },
    { id: "comedy", label: "코미디", query: "코미디 예능 웃긴 영상" },
    { id: "education", label: "교육", query: "교육 공부 강의" },
    { id: "english", label: "영어공부", query: "영어 공부 회화" },
    { id: "history", label: "역사", query: "역사 이야기 한국사" },
    { id: "science", label: "과학", query: "과학 지식 실험" },
    { id: "finance", label: "금융/투자", query: "주식 투자 경제" },
    { id: "stock", label: "주식", query: "주식 증시 투자" },
    { id: "crypto", label: "코인", query: "비트코인 코인 투자" },
    { id: "realestate", label: "부동산", query: "부동산 경매 아파트" },
    { id: "fitness", label: "운동/건강", query: "운동 건강 헬스" },
    { id: "homefit", label: "홈트", query: "홈트 운동 루틴" },
    { id: "bodybuilding", label: "보디빌딩", query: "보디빌딩 헬스" },
    { id: "pet", label: "반려동물", query: "반려동물 강아지 고양이" },
    { id: "dog", label: "강아지", query: "강아지 반려견" },
    { id: "cat", label: "고양이", query: "고양이 반려묘" },
    { id: "kids", label: "키즈/가족", query: "키즈 가족 브이로그" },
    { id: "parenting", label: "육아", query: "육아 부모 아이" },
    { id: "vlog", label: "브이로그", query: "일상 브이로그" },
    { id: "news", label: "뉴스/정치", query: "뉴스 정치 시사" },
    { id: "howto", label: "생활정보", query: "생활정보 꿀팁" },
    { id: "interior", label: "인테리어", query: "인테리어 집꾸미기" },
    { id: "gardening", label: "식물/정원", query: "식물 정원 가드닝" },
    { id: "book", label: "책/독서", query: "책 독서 리뷰" },
    { id: "art", label: "미술/디자인", query: "미술 디자인 작업" },
    { id: "photo", label: "사진/영상", query: "사진 촬영 영상 편집" },
    { id: "shorts", label: "쇼츠", query: "유튜브 쇼츠 인기 한국" },
    { id: "livestream", label: "라이브방송", query: "실시간 라이브 방송 한국" },
    { id: "influencer", label: "인플루언서", query: "인플루언서 유튜버 셀럽" },
    { id: "celebrity", label: "연예인", query: "연예인 근황 인터뷰" },
    { id: "audition", label: "오디션", query: "오디션 경연 무대" },
    { id: "trot", label: "트로트", query: "트로트 무대 인기곡" },
    { id: "hiphop", label: "힙합", query: "힙합 랩 라이브" },
    { id: "edm", label: "EDM/클럽", query: "EDM 클럽 DJ 공연" },
    { id: "classical", label: "클래식", query: "클래식 연주 공연" },
    { id: "instrument", label: "악기연주", query: "기타 피아노 드럼 연주" },
    { id: "asmr", label: "ASMR", query: "ASMR 한국 수면 힐링" },
    { id: "healing", label: "힐링", query: "힐링 감성 영상" },
    { id: "meditation", label: "명상", query: "명상 마음챙김 수면" },
    { id: "psychology", label: "심리", query: "심리 상담 인간관계" },
    { id: "relationship", label: "연애상담", query: "연애상담 연애 고민" },
    { id: "dating", label: "데이트", query: "데이트 코스 소개팅 썸" },
    { id: "adulttalk", label: "19금 토크", query: "성인 토크 연애 19금 고민" },
    { id: "sexeducation", label: "성교육/성건강", query: "성교육 성건강 피임" },
    { id: "couple", label: "커플", query: "커플 브이로그 연애" },
    { id: "marriage", label: "결혼", query: "결혼 준비 신혼부부" },
    { id: "divorce", label: "이혼/재혼", query: "이혼 재혼 상담" },
    { id: "underwear", label: "언더웨어 패션", query: "언더웨어 패션 룩북 란제리" },
    { id: "sexydance", label: "섹시댄스", query: "섹시댄스 커버댄스 무대" },
    { id: "nightlife", label: "나이트라이프", query: "클럽 라운지 밤문화 브이로그" },
    { id: "workplace", label: "직장생활", query: "직장생활 회사원 브이로그" },
    { id: "career", label: "커리어", query: "취업 이직 커리어" },
    { id: "sidehustle", label: "부업", query: "부업 N잡 수익" },
    { id: "startup", label: "창업", query: "창업 스타트업 사업" },
    { id: "marketing", label: "마케팅", query: "마케팅 브랜딩 SNS" },
    { id: "ecommerce", label: "온라인쇼핑몰", query: "스마트스토어 쇼핑몰 창업" },
    { id: "shopping", label: "쇼핑/하울", query: "쇼핑 하울 추천템" },
    { id: "productreview", label: "제품리뷰", query: "제품리뷰 추천템 비교" },
    { id: "diy", label: "DIY", query: "DIY 만들기 수리" },
    { id: "cleaning", label: "청소", query: "청소 정리 루틴" },
    { id: "laundry", label: "세탁", query: "세탁 살림 꿀팁" },
    { id: "homemaking", label: "살림", query: "살림 주부 일상" },
    { id: "appliance", label: "가전", query: "가전제품 리뷰 비교" },
    { id: "senior", label: "시니어", query: "시니어 건강 생활" },
    { id: "medical", label: "의학/건강정보", query: "의학 건강정보 병원" },
    { id: "diet", label: "다이어트", query: "다이어트 식단 운동" },
    { id: "pilates", label: "필라테스", query: "필라테스 운동 자세" },
    { id: "yoga", label: "요가", query: "요가 스트레칭 명상" },
    { id: "running", label: "러닝", query: "러닝 마라톤 운동" },
    { id: "climbing", label: "등산/클라이밍", query: "등산 클라이밍 산행" },
    { id: "martialarts", label: "격투기", query: "격투기 복싱 주짓수 UFC" },
    { id: "billiards", label: "당구", query: "당구 3쿠션 레슨" },
    { id: "boardgame", label: "보드게임", query: "보드게임 플레이 리뷰" },
    { id: "webtoon", label: "웹툰", query: "웹툰 리뷰 추천" },
    { id: "manga", label: "만화", query: "만화 애니 리뷰" },
    { id: "mystery", label: "미스터리", query: "미스터리 사건 이야기" }
  ];

  const SEARCH_EXPANSIONS = {
    art: ["아트 디자인 전시", "그림 그리기 일러스트", "디자인 포트폴리오", "공예 작가 작업실"],
    celebrity: ["연예인 이슈", "배우 인터뷰", "아이돌 예능", "셀럽 근황", "연예뉴스"],
    dating: ["데이트 브이로그", "데이트 코스 추천", "소개팅 연애", "커플 데이트", "썸 연애상담"],
    adulttalk: ["19금 토크쇼", "성인 연애 상담", "연애 고민 토크", "커플 현실 토크", "부부 관계 토크"],
    sexeducation: ["성교육 강의", "성건강 상담", "피임 정보", "산부인과 성건강", "비뇨의학과 성건강"],
    relationship: ["연애 고민", "연애 심리", "이별 상담", "소개팅 팁"],
    underwear: ["언더웨어 룩북", "란제리 패션", "속옷 리뷰", "이너웨어 추천"],
    sexydance: ["섹시댄스 직캠", "댄스 커버", "걸그룹 커버댄스", "클럽 댄스"],
    nightlife: ["클럽 브이로그", "라운지 바", "밤문화 여행", "DJ 공연"],
    meditation: ["명상 음악", "수면 명상", "마음챙김", "힐링 명상"],
    psychology: ["심리 상담", "인간관계 심리", "심리학 강의", "멘탈 관리"],
    classical: ["클래식 공연", "오케스트라 연주", "피아노 연주", "바이올린 연주"],
    instrument: ["기타 연주", "피아노 커버", "드럼 연주", "버스킹 연주"],
    webtoon: ["웹툰 추천", "웹툰 리뷰", "네이버웹툰", "카카오웹툰"],
    manga: ["만화 추천", "만화 리뷰", "애니 만화", "일본 만화"],
    mystery: ["미스터리 실화", "미제사건", "괴담 이야기", "사건 사고"]
  };

  const demoTitles = [
    ["서울 야시장 10곳 하루 만에 먹어보기", "맛지도 Korea", "food"],
    ["비 오는 날 차박 캠핑 장비 세팅", "캠핑노트", "camping"],
    ["K리그 결승 하이라이트와 전술 분석", "스포츠룸", "sports"],
    ["초대형 스튜디오 라이브 세션", "스튜디오 온", "studio"],
    ["15분 김치볶음밥 황금 레시피", "집밥연구소", "cooking"],
    ["새 스마트폰 카메라 실전 비교", "테크팩트", "tech"],
    ["게이밍 PC 조립 견적과 성능 테스트", "컴퓨터랩", "computer"],
    ["노트북 발열 잡는 세팅과 관리법", "PC클리닉", "computer"],
    ["AI 도구로 업무 자동화하기", "AI워크룸", "ai"],
    ["전기차 장거리 주행 실제 테스트", "EV드라이브", "ev"],
    ["KBO 주말 경기 핵심 장면", "야구덕후", "baseball"],
    ["봄 출근룩 30가지", "룩북데이", "fashion"],
    ["홈트 루틴으로 체력 올리기", "핏코치", "fitness"],
    ["강원도 2박 3일 여행 코스", "여행의 온도", "travel"],
    ["반려견과 보내는 하루", "펫로그", "pet"]
  ];

  const state = {
    categoryId: "all",
    mode: "popular",
    interval: 300000,
    timerId: null,
    loading: false,
    needsRefresh: false,
    items: []
  };

  const els = {
    apiKeyInput: document.getElementById("apiKeyInput"),
    saveKeyButton: document.getElementById("saveKeyButton"),
    modeSelect: document.getElementById("modeSelect"),
    categoryList: document.getElementById("categoryList"),
    currentCategory: document.getElementById("currentCategory"),
    rankingMode: document.getElementById("rankingMode"),
    apiMessage: document.getElementById("apiMessage"),
    sourceBadge: document.getElementById("sourceBadge"),
    rankingList: document.getElementById("rankingList"),
    heroSlot: document.getElementById("heroSlot"),
    resultSummary: document.getElementById("resultSummary"),
    categoryTotal: document.getElementById("categoryTotal"),
    categoryTemplate: document.getElementById("categoryTemplate"),
    itemTemplate: document.getElementById("itemTemplate")
  };

  function getApiKey() {
    return localStorage.getItem("youtubeApiKey") || window.YOUTUBE_API_KEY || "";
  }

  function init() {
    els.apiKeyInput.value = getApiKey();
    renderCategories();
    bindEvents();
    updateLabels();
    refreshRankings();
    registerServiceWorker();
  }

  function bindEvents() {
    els.saveKeyButton.addEventListener("click", () => {
      localStorage.setItem("youtubeApiKey", els.apiKeyInput.value.trim());
      refreshRankings();
    });

    els.modeSelect.addEventListener("change", () => {
      state.mode = els.modeSelect.value;
      updateLabels();
      refreshRankings();
    });
  }

  function renderCategories() {
    els.categoryList.innerHTML = "";
    els.categoryTotal.textContent = `${categories.length}개 카테고리`;
    categories.forEach((category) => {
      const node = els.categoryTemplate.content.firstElementChild.cloneNode(true);
      node.textContent = category.label;
      node.dataset.id = category.id;
      node.addEventListener("click", () => {
        state.categoryId = category.id;
        updateLabels();
        refreshRankings();
      });
      els.categoryList.appendChild(node);
    });
  }

  function updateLabels() {
    const category = getCategory();
    document.querySelectorAll(".category-pill").forEach((button) => {
      button.classList.toggle("active", button.dataset.id === state.categoryId);
    });
    els.currentCategory.textContent = category.label;
    els.rankingMode.textContent = modeLabel(state.mode);
  }

  async function refreshRankings() {
    if (state.loading) {
      state.needsRefresh = true;
      return;
    }
    state.loading = true;
    state.needsRefresh = false;
    setStatus("업데이트 중", "live");
    renderLoading();
    clearTimeout(state.timerId);

    try {
      const apiKey = getApiKey();
      const items = apiKey ? await fetchYoutubeRankings(apiKey) : buildDemoRankings();
      if (state.needsRefresh) return;
      state.items = items;
      renderRankings(items);
      clearApiMessage();
      setStatus(apiKey ? "실시간 API" : "공개 데모", apiKey ? "live" : "demo");
    } catch (error) {
      console.error(error);
      if (state.needsRefresh) return;
      setStatus("업데이트 실패", "error");
      renderError(error);
    } finally {
      const rerun = state.needsRefresh;
      state.loading = false;
      state.needsRefresh = false;
      if (rerun) {
        refreshRankings();
      } else {
        scheduleNextRefresh();
      }
    }
  }

  async function fetchYoutubeRankings(apiKey) {
    const category = getCategory();
    const videoIds = category.id === "all" && state.mode === "popular"
      ? await fetchMostPopularIds(apiKey)
      : await searchVideoIds(apiKey, category);

    if (!videoIds.length) return [];

    const details = await fetchVideoDetails(apiKey, videoIds.slice(0, MAX_CANDIDATE_IDS));
    return details
      .map(normalizeVideo)
      .sort((a, b) => b.smartScore - a.smartScore)
      .slice(0, MAX_RESULTS);
  }

  async function fetchMostPopularIds(apiKey) {
    const ids = [];
    let pageToken = "";

    while (ids.length < MAX_RESULTS) {
      const params = new URLSearchParams({
        part: "snippet,statistics",
        chart: "mostPopular",
        regionCode: "KR",
        maxResults: String(PAGE_SIZE),
        key: apiKey
      });
      if (pageToken) params.set("pageToken", pageToken);

      const response = await fetch(`https://www.googleapis.com/youtube/v3/videos?${params}`);
      const payload = await parseYoutubeResponse(response);
      ids.push(...(payload.items || []).map((item) => item.id).filter(Boolean));
      pageToken = payload.nextPageToken || "";
      if (!pageToken) break;
    }

    return ids.slice(0, MAX_RESULTS);
  }

  async function searchVideoIds(apiKey, category) {
    const ids = [];
    const seen = new Set();
    const queries = getCategoryQueries(category);
    const dayWindows = getSearchDayWindows();

    for (const days of dayWindows) {
      for (const query of queries) {
        let pageToken = "";

        while (ids.length < MAX_CANDIDATE_IDS) {
          const params = new URLSearchParams({
            part: "snippet",
            type: "video",
            regionCode: "KR",
            relevanceLanguage: "ko",
            maxResults: String(PAGE_SIZE),
            q: query,
            order: state.mode === "fresh" ? "date" : "viewCount",
            key: apiKey
          });

          if (pageToken) params.set("pageToken", pageToken);
          if (state.mode === "live") {
            params.set("eventType", "live");
            params.set("order", "viewCount");
          } else if (days > 0) {
            params.set("publishedAfter", recentIsoDate(days));
          }

          const response = await fetch(`https://www.googleapis.com/youtube/v3/search?${params}`);
          const payload = await parseYoutubeResponse(response);
          (payload.items || []).forEach((item) => {
            const videoId = item.id && item.id.videoId;
            if (videoId && !seen.has(videoId)) {
              seen.add(videoId);
              ids.push(videoId);
            }
          });

          pageToken = payload.nextPageToken || "";
          if (!pageToken || ids.length >= MAX_CANDIDATE_IDS) break;
        }

        if (ids.length >= MAX_CANDIDATE_IDS) return ids.slice(0, MAX_CANDIDATE_IDS);
      }
    }

    return ids.slice(0, MAX_CANDIDATE_IDS);
  }

  function getCategoryQueries(category) {
    return [
      category.query,
      category.label,
      ...(SEARCH_EXPANSIONS[category.id] || [])
    ].filter(Boolean).filter((query, index, list) => list.indexOf(query) === index);
  }

  function getSearchDayWindows() {
    if (state.mode === "live") return [0];
    if (state.mode === "fresh") return [7, 14, 30, 90, 0];
    return [45, 90, 180, 365, 0];
  }

  async function fetchVideoDetails(apiKey, ids) {
    const batches = [];
    for (let index = 0; index < ids.length; index += PAGE_SIZE) {
      batches.push(ids.slice(index, index + PAGE_SIZE));
    }

    const results = await Promise.all(batches.map(async (batch) => {
      const params = new URLSearchParams({
        part: "snippet,statistics,contentDetails,liveStreamingDetails",
        id: batch.join(","),
        key: apiKey
      });
      const response = await fetch(`https://www.googleapis.com/youtube/v3/videos?${params}`);
      const payload = await parseYoutubeResponse(response);
      return payload.items || [];
    }));

    return results.flat();
  }

  async function parseYoutubeResponse(response) {
    const payload = await response.json();
    if (!response.ok) {
      const message = explainYoutubeError(payload, response.status);
      throw new Error(message);
    }
    return payload;
  }

  function explainYoutubeError(payload, status) {
    const rawMessage = payload.error && payload.error.message ? payload.error.message : "";
    const reason = payload.error && payload.error.errors && payload.error.errors[0]
      ? payload.error.errors[0].reason
      : "";

    if (status === 400 && /API key not valid/i.test(rawMessage)) {
      return "API 키가 올바르지 않습니다. AIza...로 시작하는 YouTube Data API v3 키를 다시 넣고 저장해 주세요.";
    }

    if (status === 403 && /disabled|not been used|enable/i.test(rawMessage)) {
      return "이 프로젝트에서 YouTube Data API v3가 아직 사용 설정되지 않았습니다. 발급 방법 섹션의 API 사용 설정 링크를 열어 사용 설정해 주세요.";
    }

    if (status === 403 && (reason === "quotaExceeded" || /quota/i.test(rawMessage))) {
      return "YouTube API 일일 할당량이 초과되었습니다. 내일 다시 시도하거나 다른 API 키를 사용해 주세요.";
    }

    if (status === 403 && /referer|referrer|Referer/i.test(rawMessage)) {
      return "API 키의 HTTP 리퍼러 제한이 현재 주소와 맞지 않습니다. 제한에 http://127.0.0.1:8765/* 또는 배포한 사이트 주소를 추가해 주세요.";
    }

    if (status === 403) {
      return "API 키 제한 또는 권한 문제로 YouTube API에 접근하지 못했습니다. YouTube Data API v3만 허용되어 있는지 확인해 주세요.";
    }

    return rawMessage || "YouTube API 요청에 실패했습니다. API 키와 YouTube Data API v3 사용 설정을 확인해 주세요.";
  }

  function normalizeVideo(item) {
    const stats = item.statistics || {};
    const snippet = item.snippet || {};
    const thumbnails = snippet.thumbnails || {};
    const views = Number(stats.viewCount || 0);
    const likes = Number(stats.likeCount || 0);
    const comments = Number(stats.commentCount || 0);
    const publishedAt = snippet.publishedAt ? new Date(snippet.publishedAt) : new Date();
    const ageHours = Math.max(1, (Date.now() - publishedAt.getTime()) / 36e5);
    const freshness = Math.max(0, 150 - ageHours / 2);

    return {
      id: item.id,
      title: snippet.title || "제목 없음",
      channel: snippet.channelTitle || "Unknown",
      thumbnail: (thumbnails.maxres || thumbnails.high || thumbnails.medium || thumbnails.default || {}).url || "",
      url: `https://www.youtube.com/watch?v=${item.id}`,
      views,
      likes,
      comments,
      publishedAt,
      live: Boolean(item.liveStreamingDetails),
      smartScore: Math.round(Math.log10(views + 1) * 220 + Math.log10(likes + 1) * 80 + Math.log10(comments + 1) * 45 + freshness)
    };
  }

  function buildDemoRankings() {
    const category = getCategory();
    const matching = demoTitles.filter((item) => category.id === "all" || item[2] === category.id);
    const source = matching.length ? matching : [[`${category.label} 인기 영상 모음`, `${category.label} 랭킹`, category.id]];

    return Array.from({ length: MAX_RESULTS }, (_, index) => {
      const base = source[index % source.length];
      const views = 2500000 - index * 17000 + Math.round(Math.random() * 12000);
      const likes = 85000 - index * 420 + Math.round(Math.random() * 900);
      const comments = 6800 - index * 28 + Math.round(Math.random() * 80);
      return {
        id: `demo-${base[2]}-${index}`,
        title: `${base[0]} ${index + 1}`,
        channel: base[1],
        thumbnail: makeDemoThumbnail(base[0], base[2]),
        url: "https://www.youtube.com/",
        views: Math.max(3000, views),
        likes: Math.max(100, likes),
        comments: Math.max(10, comments),
        publishedAt: new Date(Date.now() - (index + 1) * 1800 * 1000),
        live: state.mode === "live" && index < 5,
        smartScore: 1000 - index * 4 + Math.round(Math.random() * 5)
      };
    });
  }

  function makeDemoThumbnail(title, categoryId) {
    const palette = {
      food: ["#f24845", "#ffb044"],
      camping: ["#138a57", "#73c66c"],
      sports: ["#2266d2", "#7fb0ff"],
      studio: ["#17191f", "#f24845"],
      tech: ["#2266d2", "#31c4a4"],
      fashion: ["#a23b72", "#f2a0c1"],
      fitness: ["#138a57", "#2266d2"],
      travel: ["#00a7a7", "#ffb044"]
    };
    const colors = palette[categoryId] || ["#f24845", "#2266d2"];
    const safeTitle = title.replace(/[<&>]/g, "");
    const svg = [
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720">`,
      `<defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient></defs>`,
      `<rect width="1280" height="720" fill="url(#g)"/>`,
      `<rect x="78" y="82" width="220" height="64" rx="32" fill="rgba(255,255,255,.85)"/>`,
      `<text x="112" y="126" fill="#17191f" font-size="34" font-family="Arial" font-weight="800">KOREA</text>`,
      `<text x="82" y="560" fill="#fff" font-size="64" font-family="Arial, sans-serif" font-weight="900">${safeTitle.slice(0, 20)}</text>`,
      `</svg>`
    ].join("");
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function renderRankings(items) {
    els.resultSummary.textContent = `${items.length}개`;
    if (!items.length) {
      renderEmpty("표시할 랭킹이 없습니다", "다른 카테고리나 모드를 선택해 주세요.");
      return;
    }

    renderHero(items[0]);
    els.rankingList.innerHTML = "";
    chunkItems(items, GROUP_SIZE).forEach((group, groupIndex) => {
      const startRank = groupIndex * GROUP_SIZE + 1;
      const endRank = startRank + group.length - 1;
      const groupTitle = document.createElement("div");
      groupTitle.className = "rank-group-title";
      groupTitle.innerHTML = `<strong>${startRank}-${endRank}위</strong><span>${group.length}개</span>`;
      els.rankingList.appendChild(groupTitle);

      group.forEach((item, groupItemIndex) => {
        renderRankCard(item, startRank + groupItemIndex);
      });
      renderAdSlot(groupIndex);
    });
  }

  function renderRankCard(item, rank) {
      const card = els.itemTemplate.content.firstElementChild.cloneNode(true);
      const link = card.querySelector(".thumb-link");
      const thumb = card.querySelector(".thumb");
      const title = card.querySelector(".title");
      link.href = item.url;
      thumb.src = item.thumbnail;
      thumb.alt = item.title;
      card.querySelector(".rank-number").textContent = rank;
      title.href = item.url;
      title.textContent = item.title;
      card.querySelector(".channel").textContent = item.channel;
      card.querySelector(".stats").innerHTML = statsHtml(item);
      card.querySelector(".score").textContent = `${formatNumber(item.smartScore)}점`;
      els.rankingList.appendChild(card);
  }

  function renderAdSlot(groupIndex) {
    const ad = COUPANG_ADS[groupIndex % COUPANG_ADS.length];
    const slot = document.createElement("aside");
    const widget = document.createElement("div");
    slot.className = "ad-card";
    widget.className = "ad-widget";
    widget.setAttribute("aria-label", "추천 상품");
    slot.innerHTML = `<span class="ad-label">추천 상품</span>`;
    slot.appendChild(widget);
    els.rankingList.appendChild(slot);
    widget.innerHTML = ad;
  }

  function chunkItems(items, size) {
    const chunks = [];
    for (let index = 0; index < items.length; index += size) {
      chunks.push(items.slice(index, index + size));
    }
    return chunks;
  }

  function renderHero(item) {
    els.heroSlot.innerHTML = `
      <article class="hero-card">
        <a class="hero-media" href="${item.url}" target="_blank" rel="noreferrer">
          <img src="${item.thumbnail}" alt="${escapeHtml(item.title)}">
          <span class="hero-rank">#1</span>
        </a>
        <div class="hero-body">
          <a class="hero-title" href="${item.url}" target="_blank" rel="noreferrer">${escapeHtml(item.title)}</a>
          <p class="channel">${escapeHtml(item.channel)}</p>
          <div class="hero-meta">${statsHtml(item)}</div>
        </div>
      </article>
    `;
  }

  function renderError(error) {
    const fallback = buildDemoRankings();
    state.items = fallback;
    renderRankings(fallback);
    setStatus("API 오류로 데모 데이터 표시 중", "demo");
    showApiMessage(error.message);
  }

  function showApiMessage(message) {
    els.apiMessage.hidden = false;
    els.apiMessage.innerHTML = `
      <strong>실시간 API 연결이 안 됐습니다.</strong>
      <span>${escapeHtml(message)}</span>
      <span>현재 화면은 선택한 카테고리의 데모 랭킹으로 표시됩니다.</span>
    `;
  }

  function clearApiMessage() {
    els.apiMessage.hidden = true;
    els.apiMessage.innerHTML = "";
  }

  function renderLoading() {
    const category = getCategory();
    const message = `${category.label} ${modeLabel(state.mode)} 불러오는 중`;
    els.resultSummary.textContent = "--";
    els.heroSlot.innerHTML = `<div class="empty-state loading-state"><div><strong>${message}</strong><p>API 응답을 기다리고 있습니다.</p></div></div>`;
    els.rankingList.innerHTML = `<div class="empty-state loading-state"><div><strong>${message}</strong><p>잠시만 기다려 주세요.</p></div></div>`;
  }

  function renderEmpty(title, body) {
    els.heroSlot.innerHTML = `<div class="empty-state"><div><strong>${title}</strong><p>${body}</p></div></div>`;
    els.rankingList.innerHTML = `<div class="empty-state"><div><strong>${title}</strong><p>${body}</p></div></div>`;
  }

  function statsHtml(item) {
    const live = item.live ? `<span class="stat-chip">LIVE</span>` : "";
    return [
      live,
      `<span class="stat-chip">조회 ${formatNumber(item.views)}</span>`,
      `<span class="stat-chip">좋아요 ${formatNumber(item.likes)}</span>`,
      `<span class="stat-chip">댓글 ${formatNumber(item.comments)}</span>`
    ].join("");
  }

  function setStatus(label, type) {
    els.sourceBadge.className = "badge";
    els.sourceBadge.title = label;
    if (type === "demo") {
      els.sourceBadge.textContent = "데모";
      els.sourceBadge.classList.add("warning");
    } else if (type === "error") {
      els.sourceBadge.textContent = "오류";
      els.sourceBadge.classList.add("error");
    } else {
      els.sourceBadge.textContent = "LIVE";
    }
  }

  function scheduleNextRefresh() {
    clearTimeout(state.timerId);
    state.timerId = setTimeout(refreshRankings, state.interval);
  }

  function getCategory() {
    return categories.find((category) => category.id === state.categoryId) || categories[0];
  }

  function modeLabel(mode) {
    return {
      popular: "인기 순위",
      fresh: "최신 급상승 순위",
      live: "라이브 순위"
    }[mode] || "인기 순위";
  }

  function recentIsoDate(days) {
    return new Date(Date.now() - days * 24 * 3600 * 1000).toISOString();
  }

  function formatNumber(value) {
    return new Intl.NumberFormat("ko-KR", {
      notation: "compact",
      maximumFractionDigits: 1
    }).format(value || 0);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function registerServiceWorker() {
    if ("serviceWorker" in navigator && location.protocol !== "file:") {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  }

  init();
})();
