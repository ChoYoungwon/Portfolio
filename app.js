/* ==========================================================================
   MINIMALIST RESUME-PORTFOLIO ACTIVE INTERACTION CONTROLLER (app.js) - ADAPTIVE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const mainLayoutWrapper = document.getElementById('main-layout-wrapper');
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const timelineCards = document.querySelectorAll('.timeline-card');
    
    // Split-Pane & Overlay Elements
    const detailView = document.getElementById('detail-view');
    const detailContentArea = document.getElementById('detail-content-area');
    const desktopDetailClose = document.getElementById('desktop-detail-close');
    
    // Mobile Overlay Elements
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileDetailContainer = document.getElementById('mobile-detail-container');
    const overlayCloseBtn = document.getElementById('overlay-close');

    // Global Interaction State Tracker
    let activeProjectKey = null;

    /* ==========================================================================
       1. LOCAL VIRTUAL FILESYSTEM DATABASE (CORS LOCAL OFFLINE FALLBACK)
       ========================================================================== */
    const vfsDetails = {
        "semes": `
            <header class="hero-section">
                <h1 class="profile-name">SEMES 인턴십 상세 문서</h1>
                <p class="profile-subtitle">PLP Sorter 반도체 설비제어 소프트웨어 최적화 및 로컬라이제이션</p>
                <ul class="detail-meta-list" style="list-style: none; display: flex; flex-wrap: wrap; gap: 10px; margin: 20px 0;">
                    <li class="skill-pill highlight-pill">C# WPF</li>
                    <li class="skill-pill highlight-pill">MVVM Pattern</li>
                    <li class="skill-pill highlight-pill">C++</li>
                    <li class="skill-pill highlight-pill">AVX2 SIMD</li>
                    <li class="skill-pill">XML/JSON</li>
                    <li class="skill-pill">Motion Control</li>
                    <li class="skill-pill">Vision API</li>
                </ul>
            </header>
            <section class="resume-section">
                <h2 class="section-title">프로젝트 배경 <span class="en-sub">Context & Target</span></h2>
                <p class="detail-text">
                    반도체 후공정 패키징 시장이 기존 원형 웨이퍼 레벨 패키지(WLP)에서 대면적 사각형 패널 레벨 패키지(PLP, 515x510mm) 구조로 전환됨에 따라, 한 번에 적재 가능한 칩 수율을 극대화하기 위한 설비 고속화가 요구되었습니다. 특히 PLP Sorter 장비는 물리적인 패널 스케일이 비대해지며 정밀 티칭 시인성과 수천 줄의 실시간 제어 로그 파싱 속도가 전체 설비 가동 효율을 결정짓는 핵심 병목 요인이었습니다.
                </p>
            </section>
            <section class="resume-section">
                <h2 class="section-title">핵심 도전 및 기술 해결 방안 <span class="en-sub">Challenges & Solutions</span></h2>
                <div class="detail-card">
                    <h3 class="doc-section-title">1. C# WPF MVVM 기반 GUI 리팩토링 (시인성 & 병목 개선)</h3>
                    <p class="detail-text">
                        <strong>[문제점]</strong> 기존의 타이트하게 커플링된 레거시 UI 컨트롤러는 제어 이벤트 처리 시 UI 메인 스레드 블로킹이 발생하여 프레임 드롭(초당 5프레임 이하) 및 장비 비전 모니터의 조작 딜레이가 심각했습니다.<br>
                        <strong>[해결책]</strong> GUI 계층을 완전한 MVVM(Model-View-ViewModel) 패턴으로 리팩토링했습니다. 하드웨어 상태 계측 데이터와 GUI 렌더링 스레드를 분리하기 위해 비동기 <code>Task</code> 및 백그라운드 워커 스레드 풀을 도입하였고, WPF의 데이터 바인딩 오버헤드를 줄이기 위해 리액티브 컬렉션 및 대리자 패턴을 적용하여 계측 패널 갱신 주기를 완전한 60FPS로 최적화했습니다.
                    </p>
                </div>
                <div class="detail-card">
                    <h3 class="doc-section-title">2. 3,000+ 다국어 로컬라이제이션 메모리 트리 최적화</h3>
                    <p class="detail-text">
                        <strong>[문제점]</strong> 설비 수출 대응을 위해 3,000개 이상의 다국어 번역 리소스(한/영/중)를 매 프레임 로드 시 XML 기반 계층 구조로 반복 탐색하여 장비 구동 중 미세한 지연 병목이 유발되었습니다.<br>
                        <strong>[해결책]</strong> XML 문서 트리를 가벼운 메모리 내 이중 해시 맵 구조와 JSON 캐싱 데이터 구조로 전면 컴파일하도록 번역 리소스 로드 모듈을 설계했습니다. 장비 시동 시 일시적으로 파싱을 완료하고, 런타임 조회 시 복잡도 <code>O(1)</code>의 인덱스 매퍼 구조로 다국어 번역을 실시간 반영하는 자동 매핑 스크립트를 구현했습니다.
                    </p>
                </div>
                <div class="detail-card">
                    <h3 class="doc-section-title">3. 비전 및 모션 제어 인터페이스 설계 (Panel Handling)</h3>
                    <p class="detail-text">
                        <strong>[문제점]</strong> 대면적 패널의 정렬 상태 계측 시, 비전 피드백 카메라 좌표계와 로봇 암(Rotor Axis) 모션 물리 좌표계 간의 동기화 정밀도가 맞지 않아 수율 로스가 일어났습니다.<br>
                        <strong>[해결책]</strong> 이더넷 소켓 기반 통신 인터페이스를 개선하고 하드웨어 모션 드라이버 라이브러리 연동 코드를 개선했습니다. 비전에서 계측한 오차 오프셋(Offset) 값을 물리 제어 루프의 미세 보정 레지스터에 실시간 피드 피드백(Feed-forward)하는 전송 라이브러리를 구축했습니다.
                    </p>
                </div>
            </section>
            <section class="resume-section">
                <h2 class="section-title">트러블슈팅 <span class="en-sub">Troubleshooting Case</span></h2>
                <div class="detail-card" style="border-left: 4px solid var(--neon-red);">
                    <span class="bug-badge">CRITICAL BUG DETECTED</span>
                    <h3 class="info-main" style="margin-bottom: 8px;">비전 모니터 화면 전환 시 OutOfMemoryException(OOM) 메모리 누수 발생</h3>
                    <p class="detail-text">
                        <strong>1. 현상:</strong> 반도체 티칭 GUI에서 비전 피드백 모드 화면을 반복적으로 열고 닫을 때, 시스템의 가용 힙(Heap) 메모리가 누적되어 증가하다가 약 4시간 가동 후 OOM으로 인해 제어 프로그램이 비정상 종료되는 치명적인 현상 발생.
                    </p>
                    <div class="highlight-box">
                        <strong>2. 원인 분석:</strong> CLR 프로파일러를 통한 힙 메모리 추적 결과, 화면이 닫혔음에도 비전 이미지 스트리밍 프레임 이벤트 핸들러가 뷰모델(ViewModel)과 강한 참조(Strong Reference) 형태로 결합되어 메모리 가비지 컬렉터(GC)에 의해 수집되지 못하고 메모리에 잔존하고 있음을 식별.
                    </div>
                    <p class="detail-text">
                        <strong>3. 해결 및 방안:</strong> 이벤트 핸들러 참조를 수동 해제할 수 있도록 약한 이벤트 패턴(Weak Event Pattern)을 적용하여 참조 연결 고리를 비동기로 분리했습니다. 또한 View 소멸 이벤트 시점에 수동으로 바인딩 해제 명령을 기동하였습니다.
                    </p>
                    <div class="code-block">
// 해결을 위해 도입한 뷰바인딩 세그먼트 클리어 로직
protected override void OnClosed(EventArgs e) {
    base.OnClosed(e);
    
    // 약한 이벤트 핸들러 직접 수동 해제
    if (this.DataContext is IDisposable disposableVM) {
        disposableVM.Dispose(); 
    }
    
    // WPF 뷰 결합 바인딩 수동 클리어로 가비지 컬렉션(GC) 수집 보장
    BindingOperations.ClearAllBindings(this);
    this.DataContext = null;
}
                    </div>
                </div>
            </section>
        `,
        "cuda": `
            <header class="hero-section">
                <h1 class="profile-name">CUDA 병렬 최적화 상세 문서</h1>
                <p class="profile-subtitle">GPGPU 대규모 분산 연산 가속화 및 GPU 메모리 극대화 튜닝</p>
                <ul class="detail-meta-list" style="list-style: none; display: flex; flex-wrap: wrap; gap: 10px; margin: 20px 0;">
                    <li class="skill-pill highlight-pill">CUDA C</li>
                    <li class="skill-pill highlight-pill">GPGPU Computing</li>
                    <li class="skill-pill highlight-pill">Shared Memory</li>
                    <li class="skill-pill highlight-pill">Coalescing</li>
                    <li class="skill-pill">Warp Divergence</li>
                    <li class="skill-pill">Memory Alignment</li>
                    <li class="skill-pill">C++</li>
                </ul>
            </header>
            <section class="resume-section">
                <h2 class="section-title">프로젝트 배경 <span class="en-sub">Context & Target</span></h2>
                <p class="detail-text">
                    대용량 시계열 이진 파일이나 대규모 구조화 데이터의 인덱싱(B+ Tree 및 해싱 알고리즘) 처리 시, CPU 단일 코어의 한계로 인해 데이터 크기가 수백 메가바이트 이상으로 증가하면 디스크 IO와 코어 연산 지연시간이 폭증하여 시스템 처리능력에 극심한 병목이 유발되었습니다. 이를 극복하기 위해 다중 GPU 스레드 그리드 스케줄링 기법을 기획하여, CPU 단일 스레드 대비 압도적인 성능 처리 가속율을 확보하는 고성능 컴퓨팅 모듈을 구현하는 것이 목표였습니다.
                </p>
            </section>
            <section class="resume-section">
                <h2 class="section-title">하드웨어 메모리 최적화 전략 <span class="en-sub">Memory Optimization Strategies</span></h2>
                <div class="detail-card">
                    <h3 class="doc-section-title">1. 공유 메모리 적재 스테이징 (__shared__ dynamic cache)</h3>
                    <p class="detail-text">
                        Rabin Fingerprinting은 슬라이딩 윈도우가 이동하며 인접 메모리를 반복 탐색해야 하는 특성을 지닙니다. 매 연산마다 전역 VRAM 메모리에 직접 순회하면 버스 트랜잭션 라운드트립이 유발됩니다. 이를 해결하기 위해 한 스레드 블록당 256개 스레드가 사용할 블록 메모리 영역을 GPU 캐시급 속도의 초고속 물리 소자 공간인 <code>__shared__</code> 메모리 영역에 비동기로 일괄 적재한 후 연산을 수행하여 캐시 탐색 레이턴시를 0에 수렴시켰습니다.
                    </p>
                </div>
                <div class="detail-card">
                    <h3 class="doc-section-title">2. 병합 메모리 접근 (Coalesced Global Memory Load)</h3>
                    <p class="detail-text">
                        한 워프(Warp) 내 32개 스레드가 VRAM 메모리 주소를 연속적으로(Aligned 32-byte chunks) 접근하지 않으면 메모리 버스 요청 횟수가 늘어나 효율이 극도로 급락합니다. 이를 위해 모든 스레드가 <code>blockIdx.x * blockDim.x + threadIdx.x</code> 공식을 철저히 따르도록 원시 데이터 포인터를 32바이트 물리 정렬 방식으로 제어하여 전역 메모리 대역폭 접근 트랜잭션을 획기적으로 낮췄습니다.
                    </p>
                </div>
                <div class="detail-card">
                    <h3 class="doc-section-title">3. 워프 분기 최소화 (Reducing Warp Divergence)</h3>
                    <p class="detail-text">
                        워프 내 스레드들이 조건문(<code>if-else</code>) 분기로 인해 서로 다른 물리적 코드를 수행할 경우, GPU 파이프라인 연산이 순차 분기 실행되어 대기 오버헤드가 누적됩니다. 배열 경계 조건 검사식을 비트 마스킹 연산 및 인라인 대입 수식으로 단순화하여, 32개 스레드가 항상 단일 동일 명령 경로(SIMT)를 경유하도록 커널 로직을 고도화했습니다.
                    </p>
                </div>
            </section>
            <section class="resume-section">
                <h2 class="section-title">트러블슈팅 <span class="en-sub">Troubleshooting Case</span></h2>
                <div class="detail-card" style="border-left: 4px solid var(--neon-red);">
                    <span class="bug-badge">PERFORMANCE BOTTLENECK SOLVED</span>
                    <h3 class="info-main" style="margin-bottom: 8px;">공유 메모리 동시 접근 뱅크 충돌(Bank Conflict) 제거로 추가 3.6배 가속 달성</h3>
                    <p class="detail-text">
                        <strong>1. 현상:</strong> CUDA 기반 슬라이딩 윈도우 연산 커널 구동 시, 이론상의 VRAM 공유 메모리 대역폭 대비 처리 효율이 25% 이하로 크게 부진하는 심각한 병목 현상이 계측됨.
                    </p>
                    <div class="highlight-box">
                        <strong>2. 원인 분석:</strong> NVIDIA Nsight Compute 프로파일러로 커널 프로파일링을 진행한 결과, 공유 메모리 뱅크 충돌(Shared Memory Bank Conflict) 수치가 극도로 높게 감지됨. 32개 스레드가 동시에 인접 공유 메모리 데이터 바이트를 순회할 때, 슬라이딩 오프셋의 STRIDE(보폭)가 32의 배수와 일치하여 32개의 하드웨어 뱅크 중 동일한 뱅크 슬롯 메모리에 동시 접근이 일어나 메모리 접근 요청이 직렬화(Serialization)되었음을 확인.
                    </div>
                    <p class="detail-text">
                        <strong>3. 해결 및 방안:</strong> 공유 메모리 뱅크 매핑 엇갈림을 위해, 할당하는 공유 메모리 배열의 2차원 가로 크기 세그먼트에 <strong>인위적인 1바이트 패딩(Padding) 요소</strong>를 한 칸 추가하여 물리 뱅크 할당 주소지를 엇갈리게 튜닝했습니다.
                    </p>
                    <div class="code-block">
// 패딩 튜닝을 적용해 뱅크 충돌을 피하는 공유 메모리 세그먼트 선언
#define BLOCK_SIZE 256
#define WINDOW_SIZE 48

// 기존: __shared__ uint8_t shared_window[BLOCK_SIZE + WINDOW_SIZE]; 
// -> 뱅크 충돌 직렬화 유발됨

// 해결: 배열 선언 가로 세그먼트에 가상 패딩 1을 더해 32 뱅크 주소 배치를 뒤흔듦
extern __shared__ uint8_t shared_window[]; // 동적 할당 오프셋 시 패딩 정렬 계산 적용
                    </div>
                </div>
            </section>
        `,
        "concentration": `
            <header class="hero-section">
                <h1 class="profile-name">실시간 농도 모니터링 시스템 상세 문서</h1>
                <p class="profile-subtitle">분산 센서 네트워크 기반 실시간 가스 농도 수집 엔진 및 시계열 백엔드 파이프라인</p>
                <ul class="detail-meta-list" style="list-style: none; display: flex; flex-wrap: wrap; gap: 10px; margin: 20px 0;">
                    <li class="skill-pill highlight-pill">FastAPI</li>
                    <li class="skill-pill highlight-pill">Python Asyncio</li>
                    <li class="skill-pill highlight-pill">MySQL</li>
                    <li class="skill-pill highlight-pill">Docker</li>
                    <li class="skill-pill">Time-series Indexing</li>
                    <li class="skill-pill">REST API</li>
                    <li class="skill-pill">Smartwatch IoT</li>
                </ul>
            </header>
            <section class="resume-section">
                <h2 class="section-title">프로젝트 배경 <span class="en-sub">Context & Target</span></h2>
                <p class="detail-text">
                    이 프로젝트는 대기 오염 물질 및 유해 가스가 급격히 유입되는 산업 현장 및 밀폐 환경에서 스마트 가상 센서와 웨어러블 생체 단말의 수집 루프를 구축한 실시간 안전 대응 모니터링 아키텍처입니다. 밀리초 단위로 쏟아지는 수백 대의 분산 노드 데이터를 비차단 동시성 처리로 소화하고 수 밀리초 단위 쿼리로 데이터 시각화를 반환하여, 공기 유해 가스 농도 급증 또는 작업자의 이상 징후가 포착되었을 때 경고 푸시 알림을 즉각 모바일과 대시보드로 전달하는 안전 파이프라인을 다집니다. 공로를 인정받아 학과 알고리즘 및 시스템 평가에서 <strong>[학과 최우수 프로젝트상]</strong>을 수상했습니다.
                </p>
            </section>
            <section class="resume-section">
                <h2 class="section-title">종단간 흐름 설계 <span class="en-sub">System Architecture</span></h2>
                <div class="flow-step-box" style="background: #fafbfc; border: 1px solid var(--color-border); border-radius: 6px; padding: 12px 16px; margin: 8px 0; display: flex; align-items: center; gap: 12px;">
                    <div class="flow-step-num" style="background-color: var(--color-primary); color: #ffffff; width: 24px; height: 24px; border-radius: 50%; display: flex; justify-content: center; align-items: center; font-weight: 700; font-size: 12px;">1</div>
                    <div><strong>하드웨어 IoT 레이어:</strong> 스마트 대기 계측 센서 모듈이 HTTP/REST API를 경유해 농도 데이터 송출.</div>
                </div>
                <div class="flow-step-box" style="background: #fafbfc; border: 1px solid var(--color-border); border-radius: 6px; padding: 12px 16px; margin: 8px 0; display: flex; align-items: center; gap: 12px;">
                    <div class="flow-step-num" style="background-color: var(--color-primary); color: #ffffff; width: 24px; height: 24px; border-radius: 50%; display: flex; justify-content: center; align-items: center; font-weight: 700; font-size: 12px;">2</div>
                    <div><strong>FastAPI 비동기 인입 엔진:</strong> Python <code>asyncio</code> 이벤트 루프가 스레드 차단 없이 대규모 동시 데이터를 고속 파싱.</div>
                </div>
                <div class="flow-step-box" style="background: #fafbfc; border: 1px solid var(--color-border); border-radius: 6px; padding: 12px 16px; margin: 8px 0; display: flex; align-items: center; gap: 12px;">
                    <div class="flow-step-num" style="background-color: var(--color-primary); color: #ffffff; width: 24px; height: 24px; border-radius: 50%; display: flex; justify-content: center; align-items: center; font-weight: 700; font-size: 12px;">3</div>
                    <div><strong>MySQL 시계열 데이터 저장소:</strong> 복합 인덱스(Composite B-Tree Index) 튜닝으로 데이터 인입 및 특정 기간 쿼리 고속 처리.</div>
                </div>
                <div class="flow-step-box" style="background: #fafbfc; border: 1px solid var(--color-border); border-radius: 6px; padding: 12px 16px; margin: 8px 0; display: flex; align-items: center; gap: 12px;">
                    <div class="flow-step-num" style="background-color: var(--color-primary); color: #ffffff; width: 24px; height: 24px; border-radius: 50%; display: flex; justify-content: center; align-items: center; font-weight: 700; font-size: 12px;">4</div>
                    <div><strong>도커 격리 배포:</strong> 개별 Docker Container 리소스를 격리하여 상호 경합 및 서비스 단절 가능성 전면 차단.</div>
                </div>
            </section>
            <section class="resume-section">
                <h2 class="section-title">트러블슈팅 <span class="en-sub">Troubleshooting Case</span></h2>
                <div class="detail-card" style="border-left: 4px solid var(--neon-red);">
                    <span class="bug-badge">DATABASE SATURATION RESOLVED</span>
                    <h3 class="info-main" style="margin-bottom: 8px;">동시 인입 증가 시 데이터베이스 접속 고갈(Connection Pool Exhaustion) 해결</h3>
                    <p class="detail-text">
                        <strong>1. 현상:</strong> 센서 가상 단말기가 200대 이상으로 증가하는 스트레스 부하 테스트 시, 백엔드 서버 콘솔에 <code>OperationalError: (2006, 'MySQL server has gone away')</code> 또는 Connection Timeout 오류가 대량 발생하며 데이터 수집이 마비되는 현상 식별.
                    </p>
                    <div class="highlight-box">
                        <strong>2. 원인 분석:</strong> FastAPI 비동기 API 엔드포인트 내에서 SQLAlchemy 세션을 기동할 때, 유휴 세션 연결을 반환하지 못하고 쿼리 실행 후 매번 신규 소켓 커넥션을 발급함으로써 MySQL 서버의 최대 접속 슬롯(Max Connections)이 즉각 포화되어 나타난 세션 접속 고갈 장애로 진단됨.
                    </div>
                    <p class="detail-text">
                        <strong>3. 해결 및 방안:</strong> SQLAlchemy 비동기 세션에 명시적인 커넥션 풀(Connection Pool) 재사용 가이드를 주입하였습니다. 풀 크기(Pool Size)와 대기 오버플로우 슬롯(Max Overflow)을 강제 적용하고 비동기 컨텍스트 매니저를 도입하여 확실하게 커넥션이 반환되도록 코드를 리팩토링했습니다.
                    </p>
                    <div class="code-block">
// SQLAlchemy 엔진 커넥션 풀 최적화 적용
engine = create_async_engine(
    DATABASE_URL,
    pool_size=20,          // 기본 유휴 접속 풀 크기 설정
    max_overflow=40,       // 피크 로드 시 오버플로우 허용 개수
    pool_recycle=3600,     // 유효 시간 지난 세션 순환 반환
    pool_pre_ping=True     // 킵얼라이브 자동 점검 활성화
)
                    </div>
                </div>
            </section>
        `,
        "explorer": `
            <header class="hero-section">
                <h1 class="profile-name">GTK4 리눅스 익스플로러 상세 문서</h1>
                <p class="profile-subtitle">POSIX 시스템 콜 기반 저수준 리눅스 파일 시스템 및 C 메모리 정밀 통제</p>
                <ul class="detail-meta-list" style="list-style: none; display: flex; flex-wrap: wrap; gap: 10px; margin: 20px 0;">
                    <li class="skill-pill highlight-pill">C언어</li>
                    <li class="skill-pill highlight-pill">GTK4</li>
                    <li class="skill-pill highlight-pill">Linux System Programming</li>
                    <li class="skill-pill highlight-pill">POSIX APIs</li>
                    <li class="skill-pill">File Descriptor</li>
                    <li class="skill-pill">GLib / GObject</li>
                    <li class="skill-pill">Valgrind Debug</li>
                </ul>
            </header>
            <section class="resume-section">
                <h2 class="section-title">프로젝트 배경 <span class="en-sub">Context & Target</span></h2>
                <p class="detail-text">
                    데스크톱 파일 매니저는 파일 시스템 메타데이터와 파일 서술자(File Descriptor)를 안전하게 관리하는 리눅스 시스템 프로그래밍의 기초석입니다. 이 프로젝트는 C언어와 GNOME 재단의 GTK4 그래픽 라이브러리를 결합하여 리눅스 환경에서 빠르고 안전하게 동작하는 파일 매니저를 구현한 성과입니다. 재귀적 폴더 탐색 시 메모리 누수가 없고 파일 락 및 심볼릭 링크 구조를 완벽하게 통제하여, 컴퓨터공학과 알고리즘 공모전에서 <strong>[공모전 우수작]</strong>으로 선정되었습니다.
                </p>
            </section>
            <section class="resume-section">
                <h2 class="section-title">리눅스 커널 파일 입출력 및 메모리 제어 <span class="en-sub">Technical Details</span></h2>
                <div class="detail-card">
                    <h3 class="doc-section-title">1. POSIX 저수준 시스템 콜 직접 제어</h3>
                    <p class="detail-text">
                        상위 파일 입출력 라이브러리(C언어 표준 <code>fopen</code> 등)를 배제하고 리눅스 커널의 실시간 파일 디스크립터를 관리하도록 설계했습니다. <code>stat</code> 및 <code>lstat</code> 시스템 콜을 통해 물리적 파일 아이노드(Inode) 번호, 8진수 파일 권한 비트(Octal Permission Bits), 하드 링크 수, 최종 수정 스탬프 및 파일 실제 크기 바이트를 직접 파싱하여 메모리 구조체에 대입했습니다.
                    </p>
                </div>
                <div class="detail-card">
                    <h3 class="doc-section-title">2. C언어 동적 힙(Heap) 메모리 누수 방어</h3>
                    <p class="detail-text">
                        가비지 컬렉터(GC)가 부재한 순수 C언어 특성상, 수만 건의 파일 메타데이터를 구조체 배열로 동적 할당(<code>malloc</code>/<code>calloc</code>) 시 미세한 누수가 장시간 구동 중 메모리 오버플로우를 발생시킵니다. 이를 위해 디렉토리 탐색 완료 시 즉각 메모리를 명시적으로 소멸시키는 힙 파괴(Destructor) 매핑을 작성하였으며, <strong>Valgrind 메모리 디버거</strong>를 기용해 프로그램 구동 전반의 메모리 리크 0바이트(Zero Memory Leak) 상태를 하드웨어 단위에서 철저히 교정했습니다.
                    </p>
                </div>
            </section>
            <section class="resume-section">
                <h2 class="section-title">트러블슈팅 <span class="en-sub">Troubleshooting Case</span></h2>
                <div class="detail-card" style="border-left: 4px solid var(--neon-red);">
                    <span class="bug-badge">MEM FAULT DETECTED</span>
                    <h3 class="info-main" style="margin-bottom: 8px;">심볼릭 링크 순환 참조에 의한 무한 재귀 Stack Overflow 해결</h3>
                    <p class="detail-text">
                        <strong>1. 현상:</strong> 리눅스의 특정 시스템 폴더(예: <code>/usr/</code> 또는 <code>/lib/</code>)를 재귀적으로 스캔할 때 프로그램이 불특정 시점에 비정상 종료되며 콘솔에 <code>Segmentation fault (core dumped)</code> 오류를 출력함.
                    </p>
                    <div class="highlight-box">
                        <strong>2. 원인 분석:</strong> 리눅스 파일 시스템 내 심볼릭 링크(Symbolic Link, 바로가기 파일) 중 일부가 상위 디렉토리를 가리키고 있음을 망각하고 구현함. 재귀 탐색 엔진이 이를 일반 디렉토리 폴더로 인지하고 하위 폴더 탐색을 위해 재귀 함수를 호출함으로써 무한 루프(Infinite Recursion)에 진입, 콜 스택 메모리가 초과되어 Stack Overflow 메모리 손상이 발생한 원인으로 밝혀짐.
                    </div>
                    <p class="detail-text">
                        <strong>3. 해결 및 방안:</strong> 파일 스캔 시 <code>stat</code> 대신 심볼릭 링크 자체의 메타데이터를 직접 읽는 <code>lstat</code> 시스템 콜을 사용하도록 탐색 모듈을 전면 개편했습니다. 또한 탐색 과정에서 방문한 디렉토리의 <strong>아이노드(Inode) 고유 번호 목록</strong>을 C언어로 구현한 HashSet 테이블 구조에 임시 기록하여, 이미 경유한 물리 아이노드를 재차 가리킬 경우 재귀 탐색 분기를 즉각 조기 반환(Early Return)하여 순환을 방어하도록 제어 루프를 수정했습니다.
                    </p>
                    <div class="code-block">
// lstat을 통해 심볼릭 링크가 가리키는 대상이 아닌 링크 그 자체를 분석
if (lstat(path, &path_stat) != 0) return;

if (S_ISLNK(path_stat.st_mode)) {
    return; // 재귀 진입 차단 (Early Return)
}
                    </div>
                </div>
            </section>
        `
    };

    /* ==========================================================================
       2. AJAX DYNAMIC LOADER & RESILIENT INJECTION
       ========================================================================== */
    function loadProjectDetail(projectKey) {
        // Desktop Split-Pane mode viewport check
        const isDesktop = window.innerWidth >= 1024;
        const targetFilename = `${projectKey}_detail.html`;

        // Highlight Active Master Card in left timeline
        timelineCards.forEach(card => {
            if (card.getAttribute('data-project') === projectKey) {
                card.classList.add('active-master-card');
            } else {
                card.classList.remove('active-master-card');
            }
        });

        // 1. AJAX Fetch attempt
        fetch(targetFilename)
            .then(response => {
                if (!response.ok) throw new Error("네트워크 오류");
                return response.text();
            })
            .then(html => {
                const parser = new DOMParser();
                const doc = parser.parseFromString(html, 'text/html');
                const contentContainer = doc.querySelector('.resume-container');
                const cleanHtml = contentContainer ? contentContainer.innerHTML : html;
                
                injectContent(cleanHtml, isDesktop, projectKey);
            })
            .catch(err => {
                // 2. Offline file:// Local Fallback
                console.log(`AJAX Fetch failed (${err.message}). Using local VFS database fallback.`);
                const localHtml = vfsDetails[projectKey];
                if (localHtml) {
                    injectContent(localHtml, isDesktop, projectKey);
                } else {
                    injectContent(`<p style="padding: 40px; text-align: center; color: var(--text-muted);">오류: 데이터를 로드할 수 없습니다.</p>`, isDesktop, projectKey);
                }
            });
    }

    function injectContent(htmlContent, isDesktop, projectKey) {
        const wrappedHtml = `<div class="loaded-detail-body fade-in-slide">${htmlContent}</div>`;
        
        if (isDesktop) {
            // Apply open class to container to trigger smooth width shift grid transition
            mainLayoutWrapper.classList.add('is-detail-open');
            detailContentArea.innerHTML = wrappedHtml;
            detailView.scrollTop = 0; // Scroll to top
            activeProjectKey = projectKey;
        } else {
            // Mobile Bottom Sheet Overlay
            mobileDetailContainer.innerHTML = wrappedHtml;
            mobileOverlay.classList.add('overlay-active');
            document.body.style.overflow = 'hidden'; // lock scrolling
            activeProjectKey = projectKey;
        }
    }

    /* ==========================================================================
       3. CLOSING TRANSITIONS SYSTEM (MASTER COLUMN RESET)
       ========================================================================== */
    function closeDetail() {
        activeProjectKey = null;
        
        // 1. Reset Desktop Grid Width Shifts
        mainLayoutWrapper.classList.remove('is-detail-open');
        
        // 2. Reset Active Highlighting Borders
        timelineCards.forEach(card => {
            card.classList.remove('active-master-card');
        });
        
        // 3. Clear Right Panel after transition wraps up
        setTimeout(() => {
            if (!activeProjectKey) {
                detailContentArea.innerHTML = '';
            }
        }, 400); // Wait for CSS transform/grid transition (350ms) to complete

        // 4. Reset Mobile Overlays
        mobileOverlay.classList.remove('overlay-active');
        document.body.style.overflow = ''; // Restore scrolling
        setTimeout(() => {
            if (!activeProjectKey) {
                mobileDetailContainer.innerHTML = '';
            }
        }, 300);
    }

    // Attach click listener to circular Close (X) button
    desktopDetailClose.addEventListener('click', (e) => {
        e.stopPropagation();
        closeDetail();
    });

    // Close Mobile Overlay close trigger
    overlayCloseBtn.addEventListener('click', closeDetail);

    // Close mobile overlay on background click
    mobileOverlay.addEventListener('click', (e) => {
        if (e.target === mobileOverlay) {
            closeDetail();
        }
    });

    /* ==========================================================================
       4. INTERACTIVE TIMELINE CLICKS & TOGGLES
       ========================================================================== */
    timelineCards.forEach(card => {
        const projectKey = card.getAttribute('data-project');
        
        // Listen to overall card clicks
        card.addEventListener('click', (e) => {
            // Intercept if clicking on accordion headers or buttons (handled separately)
            if (!e.target.classList.contains('spec-doc-btn') && !e.target.closest('.detail-action-row') && !e.target.closest('.accordion-header')) {
                // Wide Screen: Clicking card toggles open or loads detail
                if (window.innerWidth >= 1024) {
                    if (activeProjectKey === projectKey) {
                        closeDetail(); // Toggle shut if already active project is clicked again!
                    } else {
                        loadProjectDetail(projectKey);
                    }
                }
            }
        });

        // Detailed spec document buttons click
        const specBtn = card.querySelector('.spec-doc-btn');
        if (specBtn) {
            specBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (activeProjectKey === projectKey) {
                    closeDetail(); // Toggle shut if already active
                } else {
                    loadProjectDetail(projectKey);
                }
            });
        }
    });

    // Accordion headers (for standard expanding lists on left list)
    accordionHeaders.forEach(header => {
        header.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = header.parentElement;
            const projectKey = card.getAttribute('data-project');
            
            // In Desktop mode, clicking header toggles open/close the right pane
            if (window.innerWidth >= 1024) {
                if (activeProjectKey === projectKey) {
                    closeDetail(); // Toggle shut
                } else {
                    loadProjectDetail(projectKey);
                }
            } else {
                // In mobile, clicking header opens mobile overlay
                loadProjectDetail(projectKey);
            }
            
            // Standard Left-side slide toggle
            const detailPane = card.querySelector('.accordion-detail');
            const isExpanding = !card.classList.contains('expanded-card');
            
            document.querySelectorAll('.timeline-wrapper .timeline-card.expanded-card').forEach(otherCard => {
                if (otherCard !== card) {
                    otherCard.classList.remove('expanded-card');
                    otherCard.querySelector('.accordion-detail').style.maxHeight = '0';
                }
            });

            if (isExpanding) {
                card.classList.add('expanded-card');
                detailPane.style.maxHeight = detailPane.scrollHeight + 'px';
            } else {
                card.classList.remove('expanded-card');
                detailPane.style.maxHeight = '0';
            }
        });
    });

    /* ==========================================================================
       5. TECHNOLOGY TAG FILTERING
       ========================================================================== */
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');
            
            // Close details if active project gets filtered out
            let isCurrentActiveFilteredOut = false;

            timelineCards.forEach(card => {
                const cardTags = card.getAttribute('data-tags') || '';
                const hasMatchingTag = cardTags.split(' ').includes(filterValue);
                const projectKey = card.getAttribute('data-project');

                if (filterValue === 'all' || hasMatchingTag) {
                    card.classList.remove('filtered-out');
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(8px)';
                    setTimeout(() => {
                        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.classList.add('filtered-out');
                    card.classList.remove('expanded-card');
                    card.querySelector('.accordion-detail').style.maxHeight = '0';
                    card.classList.remove('active-master-card');
                    
                    if (activeProjectKey === projectKey) {
                        isCurrentActiveFilteredOut = true;
                    }
                }
            });

            if (isCurrentActiveFilteredOut) {
                closeDetail(); // close detail view since active card is filtered out
            }
        });
    });

    /* ==========================================================================
       6. INITIALIZATION - PRISTINE STATE (HIDDEN BY DEFAULT)
       ========================================================================== */
    // No projects are pre-loaded or pre-selected on initial load, keeping the resume centered.
    // Accordions start collapsed.
});
