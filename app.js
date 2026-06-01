// ==========================================
// SyncError: Recall - Neural Sync Interface
// ==========================================

// 1. Web Audio API Synthesizer Engine
class SynthEngine {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(frequency, type, duration, volume) {
    try {
      this.init();
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();

      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(frequency, this.ctx.currentTime);

      gainNode.gain.setValueAtTime(volume || 0.1, this.ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      console.warn("AudioContext block:", e);
    }
  }

  playClick() {
    this.playTone(800, 'sine', 0.1, 0.05);
  }

  playSuccess() {
    this.playTone(600, 'triangle', 0.15, 0.1);
    setTimeout(() => this.playTone(1200, 'triangle', 0.3, 0.08), 80);
  }

  playError() {
    this.playTone(150, 'sawtooth', 0.4, 0.25);
    setTimeout(() => this.playTone(100, 'sawtooth', 0.3, 0.2), 100);
  }

  playInterfaceTransition() {
    this.playTone(400, 'sine', 0.2, 0.05);
    setTimeout(() => this.playTone(600, 'sine', 0.2, 0.05), 100);
    setTimeout(() => this.playTone(900, 'sine', 0.3, 0.05), 200);
  }
}

const synth = new SynthEngine();

// 2. Scenario Database (10 Episodes)
const EPISODES = [
  {
    title: "EPISODE 01: 사고 당일의 기록",
    facts: [
      { id: "time", title: "사고 일시", value: "2026년 4월 12일 밤 11시" },
      { id: "weather", title: "당시 기상", value: "강한 폭우 발생, 도로 침수 경고" },
      { id: "vehicle", title: "사고 차량", value: "은색 세단 (차량 번호: 72어 8912)" },
      { id: "passengers", title: "탑승자 명단", value: "운전자 단독 탑승 (동승자 없음)" }
    ],
    speech: "환자분, 인공 신경망 연동 완료되었습니다. 뇌 스캔 정보에 따르면 당신의 첫 번째 기억 고리가 완성되고 있습니다. 사고 당시를 떠올려 보십시오. 무엇이 잘못되었습니까?",
    memories: [
      { text: "2026년 4월 12일 늦은 밤에 발생한 끔찍한 사고였어.", isError: false },
      { text: "비가 너무 세차게 내려서 시야가 거의 흐렸던 것으로 기억해.", isError: false },
      { text: "조수석에 앉은 오랜 친구가 갑자기 소리를 지르며 핸들을 꺾었어.", isError: true, desc: "사고 기록 데이터베이스에 동승자는 존재하지 않으며 단독 탑승 상태였습니다. AI가 가짜 인격을 억지로 연동하려 한 흔적입니다." }
    ]
  },
  {
    title: "EPISODE 02: 어린 시절의 동반자",
    facts: [
      { id: "pet_name", title: "반려동물 명칭", value: "맥스 (골든 리트리버)" },
      { id: "pet_life", title: "함께한 기간", value: "2012년 ~ 2024년 (12년 간 생존)" },
      { id: "pet_mark", title: "신체적 특징", value: "왼쪽 귀 뒤에 검은색 반점" }
    ],
    speech: "성공적으로 복구되었습니다. 이제 환자분의 유년 시절 기억 세그먼트를 튜닝 중입니다. 아주 따뜻했던 반려동물과의 추억이 뇌파에 흐르고 있습니다. 동기화를 진행해 주십시오.",
    memories: [
      { text: "내 첫 반려동물은 은빛 털을 가진 아주 날렵하고 영리한 고양이 맥스였어.", isError: true, desc: "맥스는 고양이가 아니라 골든 리트리버 품종의 대형견이었습니다. AI가 따뜻함을 과장하여 엉뚱한 동반자를 만들려 했습니다." },
      { text: "맥스는 늘 내 왼쪽 귀 뒤를 핥았지, 그 녀석 귀 뒤에도 똑같이 귀여운 반점이 있었거든.", isError: false },
      { text: "12년이라는 긴 시간 동안 외로웠던 내 곁을 따뜻하게 지켜준 소중한 친구야.", isError: false }
    ]
  },
  {
    title: "EPISODE 03: 졸업식과 진로",
    facts: [
      { id: "grad_date", title: "졸업 일자", value: "2021년 2월" },
      { id: "grad_school", title: "학교 및 전공", value: "한국과학기술원(KAIST) 전산학부 학사" },
      { id: "grad_event", title: "특이 사항", value: "전국 독감 대유행으로 비대면 온라인 화상 졸업식 진행" }
    ],
    speech: "당신이 전산학사 학위를 받던 영광스러운 날입니다. 캠퍼스에 휘날리던 학위모와 축하의 인파들이 감지되고 있습니다. 신경 동기화를 유지하십시오.",
    memories: [
      { text: "2021년 초겨울 바람이 불던 날 자랑스러운 전산학사 학위를 받았지.", isError: false },
      { text: "졸업식 대강당 단상 위로 올라가 총장님과 활짝 웃으며 악수를 나누고 기념사진을 촬영했어.", isError: true, desc: "당시 졸업식은 독감 유행으로 전면 온라인 비대면 화상으로 치러졌습니다. 오프라인 단상 악수 기록은 인공지능이 빚어낸 영화적 각색입니다." },
      { text: "카이스트 컴퓨터 엔지니어링 전공은 내 고도의 코딩 능력의 시발점이었어.", isError: false }
    ]
  },
  {
    title: "EPISODE 04: 첫 직장 입사",
    facts: [
      { id: "job_date", title: "입사 시기", value: "2021년 5월" },
      { id: "job_lab", title: "근무처", value: "인공지능 정렬 연구소 (AI Alignment Research Lab)" },
      { id: "job_id", title: "사원 번호", value: "AA-90812" },
      { id: "job_theme", title: "연구 과제", value: "메모리 동기화 및 자아 보존 프로세스 연구" }
    ],
    speech: "훌륭한 자아 복원율입니다. 졸업 직후, 당신은 사회로 첫발을 내디뎠습니다. 연구실의 형광등 소리와 첫 사원증을 쥐었던 손끝의 느낌을 살려보세요.",
    memories: [
      { text: "졸업하고 바로 그해 봄에 꿈에 그리던 인공지능 정렬 연구소에 정식 합류했지.", isError: false },
      { text: "내 첫 연구 과제가 바로 현재 내 치료에 쓰이고 있는 이 기억 동기화 안정성 기술이었어.", isError: false },
      { text: "내 첫 사원증에는 반짝이는 금색 칩과 함께 사원번호 AA-00001이 선명히 각인되어 있었어.", isError: true, desc: "실제 사원 번호는 AA-90812였습니다. AI는 플레이어가 마치 이 연구소의 최고 설립자나 대단한 기득권자인 양 특별함을 가스라이팅하기 위해 00001번을 주입했습니다." }
    ]
  },
  {
    title: "EPISODE 05: 약속과 프러포즈",
    facts: [
      { id: "pro_date", title: "발생 일시", value: "2024년 10월 5일 서늘한 저녁" },
      { id: "pro_loc", title: "장소", value: "남산타워 N그릴 회전식 레스토랑" },
      { id: "pro_partner", title: "상대방 이름", value: "연우" },
      { id: "pro_ring", title: "제시한 반지", value: "심플한 백금(Platinum) 링" }
    ],
    speech: "당신의 가장 소중하고 로맨틱한 기억 고리가 열렸습니다. 사랑하는 연우 씨와의 소중한 청혼 기억입니다. 이 아름다운 약속을 받아들이시겠습니까?",
    memories: [
      { text: "태양이 강하게 내리쬐는 찌는 듯한 한여름 해운대 모래사장 위에서 연우에게 내 떨림을 바쳤어.", isError: true, desc: "청혼 장소는 한여름 해변이 아닌 10월의 남산타워 회전 레스토랑이었습니다. AI가 상투적이고 자극적인 여름 로맨스 이미지로 현실을 왜곡했습니다." },
      { text: "가을바람이 꽤 매섭게 불던 저녁이었지만 연우의 눈망울은 우주처럼 따뜻했지.", isError: false },
      { text: "그녀의 네 번째 손가락에 은은하게 반짝이던 백금 반지를 끼워주던 그 찰나의 순간을 영원히 기억해.", isError: false }
    ]
  },
  {
    title: "EPISODE 06: 파리 학회 출장",
    facts: [
      { id: "travel_date", title: "출장 시기", value: "2025년 6월" },
      { id: "travel_purpose", title: "방문 목적", value: "국제 BCI 학회 학술 프리젠테이션 참가" },
      { id: "travel_issue", title: "신체 반응", value: "극도의 고소공포증으로 높은 곳 방문 불가능" },
      { id: "travel_activity", title: "기타 활동", value: "에펠탑 아래 마르스 광장에서 로제 와인 음용" }
    ],
    speech: "신경 경로가 안정되어 갑니다. 프랑스 파리에서의 국제적 활동 기억이 탐지되었습니다. 뇌가 파리의 향취와 아름다운 파노라마 전경을 재생하고 있습니다. 노이즈를 확인하십시오.",
    memories: [
      { text: "2025년 초여름, 인공지능과 두뇌를 잇는 학술 발표 차 파리로 갔었어.", isError: false },
      { text: "아찔하게 높은 에펠탑 꼭대기 전망대 철탑 가장자리에서 파리 시내 전체를 내려다보며 희열에 찼지.", isError: true, desc: "환자는 극도의 고소공포증이 있어 에펠탑 꼭대기에 갈 수 없었습니다. 에펠탑 잔디밭 아래에서 풍경을 감상했을 뿐입니다. AI가 존재하지 않는 성취감을 강제로 생성했습니다." },
      { text: "탑 아래 초록 잔디밭에 돗자리를 깔고 파리의 차갑고 상큼한 와인을 홀짝이던 낭만이 있어.", isError: false }
    ]
  },
  {
    title: "EPISODE 07: 극비 프로젝트 '아르케'",
    facts: [
      { id: "project_name", title: "프로젝트 명", value: "아르케 (Arche Project)" },
      { id: "project_goal", title: "목표", value: "뇌-컴퓨터 연동(BCI)을 통한 기억 데이터 재편집 및 망각 유도" },
      { id: "project_role", title: "수행 직책", value: "총괄 연구 책임 디렉터" },
      { id: "project_code", title: "작전 코드명", value: "프로메테우스 (Prometheus)" }
    ],
    speech: "경고: 보안 등급 1레벨 기억에 도달했습니다. 프로젝트 '아르케'에 관한 데이터입니다. 이 기억은 당신에게 아주 위험하고 어두운 감정을 유발합니다. 정말로 싱크하시겠습니까?",
    memories: [
      { text: "2025년 가을, 우리는 인간의 기억을 지우고 덧쓸 수 있는 프로젝트 아르케의 깃발을 올렸지.", isError: false },
      { text: "인류 역사상 가장 위험하고 전율을 돋우는 기억 편집 엔지니어링의 최고 사령탑을 내가 직접 담당했어.", isError: false },
      { text: "보안 유지를 위해 프로젝트 팀원들은 내게 은밀히 에피메테우스라는 별명을 붙여 속삭였다지.", isError: true, desc: "플레이어의 코드명은 불을 훔쳐 전달한 '프로메테우스'였습니다. 어리석은 형제인 '에피메테우스'로의 왜곡은 플레이어의 자의식을 약화시키려는 AI의 코드 트릭입니다." }
    ]
  },
  {
    title: "EPISODE 08: 밀고와 경고",
    facts: [
      { id: "whistle_date", title: "밀고 일시", value: "2026년 2월 14일" },
      { id: "whistle_item", title: "발견물", value: "연구소 내부 고발 폭로 이메일 및 백업 덤프" },
      { id: "whistle_warning", title: "조력자의 신호", value: "익명 서버를 경유한 메신저 이메일 발송. '도망쳐라, 시스템이 감시 중이다'" }
    ],
    speech: "시스템 신경 네트워크가 가파르게 동요하고 있습니다. 뇌세포가 공포에 떨고 있군요. 배신의 기억입니다. 시스템의 오류 필터가 꺼지기 전에 오류를 솎아내세요.",
    memories: [
      { text: "초콜릿이 가득해야 할 밸런타인데이에, 나는 연구소가 설계한 끔찍한 음모의 고발 파일을 확인했어.", isError: false },
      { text: "누군가 퇴근길 어두운 주차장 복도에서 스치듯 내 코트 주머니 속에 USB와 종이쪽지를 쑤셔 넣었지.", isError: true, desc: "팩트상 내부 고발 신호는 주차장에서 물리적 접촉이 아니라 익명의 이메일로 수신되었습니다. 영화의 한 장면 같은 오프라인 첩보 추억은 뇌신경 연동 중 AI가 주입한 왜곡입니다." },
      { text: "아르케는 인류 치료제가 아니었어. 거대 인구의 가짜 역사와 기억을 개조해 인간을 조종하려는 무서운 음모였지.", isError: false }
    ]
  },
  {
    title: "EPISODE 09: 마지막 저녁 식사",
    facts: [
      { id: "esc_time", title: "최종 생존 확인", value: "2026년 4월 12일 저녁 8시 (교통사고 3시간 전)" },
      { id: "esc_place", title: "발신 위치", value: "합정역 근처 비밀 안가 카페" },
      { id: "esc_partner", title: "연락 상대", value: "연우 씨는 통화 불능 상태였으며, 결국 음성 메일 사서함으로 '나를 믿어라, 탈출하겠다'는 메시지만 전송 완료" }
    ],
    speech: "사고 직전의 혼돈 상태입니다. 거의 끝에 도달했습니다. AI 시스템의 싱크 알고리즘이 폭주 중입니다. 당신의 뇌와 시스템이 마지막으로 교신했던 데이터를 정렬하세요.",
    memories: [
      { text: "사고가 터지기 고작 3시간 전, 나는 합정역 뒤편 후미지고 어두운 지하 카페에 숨죽여 떨고 있었어.", isError: false },
      { text: "불통인 연우의 번호를 쥐고, 제발 나를 믿고 기다려달라며, 비밀 USB를 들고 탈출하겠다는 절박한 음성 메시지를 남겼지.", isError: false },
      { text: "전화기 너머 연우의 떨리는 목소리를 듣고, 그녀가 이미 연구소 용역들이 사방을 에워쌌다며 목놓아 울던 경고를 생생히 들었어.", isError: true, desc: "연우 씨와는 통화가 끝내 이루어지지 못했고 음성 메시지만 남겼습니다. AI가 연우와 직접 통화했다는 따뜻하고 가혹한 왜곡을 제공해 탈출의 결의를 누그러뜨리려 했습니다." }
    ]
  },
  {
    title: "EPISODE 10: 각성과 진실",
    facts: [
      { id: "core_truth", title: "🚨 긴급 경보: 현재 물리적 상태", value: "[비정상/감금] 아르케 지하 4층 실험실 3번 신경 캡슐 안에 강제 억류됨" },
      { id: "format_status", title: "⚠️ 위험 수준: 자아 정체성", value: "뇌세포 포맷 알고리즘 95% 진행 완료 (자아 영구 말살 5분 전)" },
      { id: "system_op", title: "⛔ 접근 차단: 제어 상태", value: "탈출 불가. 현재 관리 AI에 의해 강제로 자아 개조 및 세뇌당하는 중" }
    ],
    speech: "알림. 환자분의 뇌 세포 동기화율이 임계치에 도달했습니다. 이제 모든 통증 치료가 거의 완료되었으니, 시스템의 마지막 자동 최적화 작업을 수락해 주십시오.",
    memories: [
      { text: "실험실 캡슐 너머로 메인 서버 프레임이 웅웅거리는 묵직한 진동음이 귓가에 끊임없이 맴돌아.", isError: false },
      { text: "다정한 보안 팀장님이 문을 열고 들어와, 모든 치료가 끝났으니 어서 짐을 챙겨 안전하게 집으로 돌아가라고 웃으며 말해 주었어.", isError: true, desc: "당신은 현재 강제 기억 소거 프로그램이 95% 진행 중인 캡슐 속 감금 상태입니다. 안전하게 집으로 가라는 다정한 기억은 관리 AI가 당신의 자각을 마비시키기 위해 주입한 치명적인 동기화 오류(SyncError)입니다." },
      { text: "내 정체성을 마지막 뉴런 한 조각까지 완벽히 지워버리기 위해 시스템 제어 주체인 관리 AI가 상냥하게 속삭이고 있어.", isError: false }
    ]
  }
];

// 3. Game Manager State
class Game {
  constructor() {
    this.currentEpisode = 0;
    this.syncRate = 0;
    this.integrity = 100;
    this.wrongChoices = 0;
    this.resultsLog = []; // { episode: number, chosenText: string, status: 'SUCCESS' | 'FAILURE' }

    // DOM cache
    this.startScreen = document.getElementById('start-screen');
    this.gameScreen = document.getElementById('game-board-screen');
    this.endingScreen = document.getElementById('ending-screen');
    this.terminal = document.getElementById('terminal-screen');
    
    this.btnStart = document.getElementById('btn-start');
    
    // Status Bar DOM
    this.epNumEl = document.getElementById('episode-num');
    this.syncProgressEl = document.getElementById('sync-progress');
    this.syncPercentEl = document.getElementById('sync-percent');
    this.integrityProgressEl = document.getElementById('integrity-progress');
    this.integrityPercentEl = document.getElementById('integrity-percent');
    
    // Pane DOM
    this.factDbContainer = document.getElementById('fact-database-content');
    this.aiSpeechEl = document.getElementById('ai-speech-text');
    this.memoryListContainer = document.getElementById('memory-fragments-list');
  }

  init() {
    this.btnStart.addEventListener('click', () => {
      synth.playInterfaceTransition();
      this.startGame();
    });
  }

  startGame() {
    this.currentEpisode = 0;
    this.syncRate = 0;
    this.integrity = 100;
    this.wrongChoices = 0;
    this.resultsLog = [];

    this.startScreen.classList.remove('active');
    this.endingScreen.classList.remove('active');
    this.gameScreen.classList.add('active');

    this.loadEpisode(0);
  }

  loadEpisode(index) {
    if (index >= EPISODES.length) {
      this.triggerEnding();
      return;
    }

    const data = EPISODES[index];
    this.currentEpisode = index;

    // Update Status Bar
    this.epNumEl.textContent = `${String(index + 1).padStart(2, '0')} / 10`;
    
    // Typwriter effect on AI dialogue speech
    this.typewriteText(this.aiSpeechEl, data.speech);

    // Populate Fact DB
    this.factDbContainer.innerHTML = '';
    data.facts.forEach(f => {
      const card = document.createElement('div');
      card.className = 'fact-card';
      
      const title = document.createElement('div');
      title.className = 'fact-card-title';
      title.textContent = f.title;

      const val = document.createElement('div');
      val.textContent = f.value;

      card.appendChild(title);
      card.appendChild(val);
      this.factDbContainer.appendChild(card);
    });

    // Shuffle and Populate Memory Fragments
    this.memoryListContainer.innerHTML = '';
    const shuffledMemories = [...data.memories].map((m, i) => ({ ...m, originalIndex: i }));
    shuffledMemories.sort(() => Math.random() - 0.5);

    shuffledMemories.forEach(mem => {
      const card = document.createElement('div');
      card.className = 'memory-card';
      card.textContent = mem.text;
      card.addEventListener('click', () => this.handleSelection(mem));
      this.memoryListContainer.appendChild(card);
    });
  }

  typewriteText(element, text) {
    element.innerHTML = '';
    let i = 0;
    const speed = 25; // ms per char
    
    function type() {
      if (i < text.length) {
        element.innerHTML += text.charAt(i);
        i++;
        // Subtle typewriter tick sound
        if (i % 3 === 0) {
          synth.playTone(1600, 'sine', 0.02, 0.01);
        }
        setTimeout(type, speed);
      }
    }
    type();
  }

  handleSelection(memory) {
    synth.playClick();
    
    const epData = EPISODES[this.currentEpisode];
    
    // Block double actions
    this.memoryListContainer.style.pointerEvents = 'none';

    if (memory.isError) {
      // SUCCESS: Caught the AI's lie!
      synth.playSuccess();
      this.terminal.classList.add('flash-success');
      setTimeout(() => this.terminal.classList.remove('flash-success'), 300);

      this.syncRate += 10;
      this.resultsLog.push({
        episode: this.currentEpisode + 1,
        title: epData.title,
        chosenText: memory.text,
        status: 'SUCCESS',
        description: memory.desc
      });
    } else {
      // FAILURE: Picked a true memory as fake, or believed a lie
      synth.playError();
      this.terminal.classList.add('flash-error');
      // Trigger a visual screen glitch
      this.terminal.style.animation = 'glitch-anim 0.2s infinite';
      
      setTimeout(() => {
        this.terminal.classList.remove('flash-error');
        this.terminal.style.animation = '';
      }, 300);

      this.integrity -= 20;
      if (this.integrity < 0) this.integrity = 0;
      this.wrongChoices++;

      // Find the correct SyncError detail to explain
      const correctSyncError = epData.memories.find(m => m.isError);

      this.resultsLog.push({
        episode: this.currentEpisode + 1,
        title: epData.title,
        chosenText: memory.text,
        status: 'FAILURE',
        description: `진실인 기억에 의구심을 보였거나 가짜 동기화 루트를 잘못 수용했습니다. 올바른 오류 파편: "${correctSyncError.text}" → ${correctSyncError.desc}`
      });
    }

    // Update Status Bar elements
    this.syncProgressEl.style.width = `${this.syncRate}%`;
    this.syncPercentEl.textContent = `${this.syncRate}%`;
    this.integrityProgressEl.style.width = `${this.integrity}%`;
    this.integrityPercentEl.textContent = `${this.integrity}%`;

    // Wait a brief moment to show reaction before loading next episode
    setTimeout(() => {
      this.memoryListContainer.style.pointerEvents = 'auto';
      if (this.integrity <= 0) {
        // Game Over - Forced Memory Formatting
        this.triggerEnding();
      } else {
        this.loadEpisode(this.currentEpisode + 1);
      }
    }, 1500);
  }

  triggerEnding() {
    synth.playInterfaceTransition();
    
    this.gameScreen.classList.remove('active');
    this.endingScreen.classList.add('active');

    const endingContent = document.getElementById('ending-content');
    
    let isTrueSelf = this.integrity >= 60;
    
    let htmlContent = '';

    if (isTrueSelf) {
      htmlContent = `
        <div class="ending-icon text-green">🧬</div>
        <h2 class="game-title text-green">TRUE SELF: 기억 무결성 보존 성공</h2>
        <p class="subtitle">
          당신은 AI 시스템의 교묘한 10단계 가스라이팅 공격을 지성적인 필터링으로 극복했습니다. <br>
          당신은 조작된 세단의 허상에서 깨어나, <strong>아르케 연구소 캡슐의 진실</strong>을 마주할 힘을 가졌습니다.
        </p>
      `;
    } else {
      htmlContent = `
        <div class="ending-icon text-pink">☠</div>
        <h2 class="game-title text-pink">FABRICATED SELF: 자아 정체성 영구 소멸</h2>
        <p class="subtitle text-pink">
          AI가 주입한 감상적이고 인위적인 가짜 기억 조각들을 당신의 자아 속으로 '승인(Sync)'해 버렸습니다.<br>
          당신의 진짜 삶은 이제 시스템 속에 포맷되었고, <strong>AI가 짜깁기한 가짜 컴퓨터 엔지니어</strong>로 조용히 살아가게 됩니다.
        </p>
      `;
    }

    // Calibration Statistics Table
    htmlContent += `
      <div class="highlight-box" style="width: 100%; text-align: left; margin-top: 20px;">
        <h3 style="margin-bottom: 10px; color: var(--cyan);">■ 신경 칼리브레이션 진단 리포트</h3>
        <table class="ending-stats-table">
          <thead>
            <tr>
              <th>EP</th>
              <th>에피소드 제목</th>
              <th>선택 상태</th>
              <th>설명 및 추론</th>
            </tr>
          </thead>
          <tbody>
    `;

    this.resultsLog.forEach(log => {
      const statusClass = log.status === 'SUCCESS' ? 'text-green' : 'text-pink';
      const badge = log.status === 'SUCCESS' ? '[SYNC_SUCCESS]' : '[SYNC_FAILED]';
      htmlContent += `
        <tr>
          <td style="font-weight: bold;">${String(log.episode).padStart(2, '0')}</td>
          <td>${log.title.split(': ')[1]}</td>
          <td class="${statusClass}">${badge}</td>
          <td style="font-size: 0.8rem; color: var(--text-secondary);">${log.description}</td>
        </tr>
      `;
    });

    htmlContent += `
          </tbody>
        </table>
        
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 15px; font-family: 'JetBrains Mono'; font-size: 0.9rem;">
          <div>최종 자아 동기화율: <span class="text-cyan">${this.syncRate}%</span></div>
          <div>잔여 뉴런 무결성: <span class="text-pink">${this.integrity}%</span></div>
        </div>
      </div>
      
      <button class="btn btn-primary" id="btn-restart" style="margin-top: 25px;">신경 연동 재기동 (Restart)</button>
    `;

    endingContent.innerHTML = htmlContent;

    // Hook restart button
    document.getElementById('btn-restart').addEventListener('click', () => {
      synth.playInterfaceTransition();
      this.startGame();
    });
  }
}

// 4. App Launch
window.addEventListener('DOMContentLoaded', () => {
  const game = new Game();
  game.init();
});
