# 세금길라잡이 — 국세 주제 포트폴리오

국세와 프로그래밍 학습 프로젝트를 소개하는 반응형 포트폴리오입니다. HTML, CSS, JavaScript의 **이벤트 → 상태 변경 → 화면 갱신**을 직접 익히기 위한 정적 웹사이트입니다. 특정인의 세무사 자격이나 실제 상담 서비스는 확인되지 않아 주장하지 않습니다.

## 미션 목표와 산출물

- 시맨틱 HTML과 모바일 우선 CSS로 소개·관심 분야·프로젝트·문의 화면을 구성합니다.
- 메뉴, 테마, 스크롤, 애니메이션, 입력 검증을 JavaScript로 구현합니다.
- GitHub API에서 `manbok2028`의 공개 저장소를 불러오고 로딩·성공·빈 결과·오류 상태를 표시합니다.
- GitHub 저장소: [manbok2028/AISW1-1](https://github.com/manbok2028/AISW1-1)
- GitHub Pages 주소: [manbok2028.github.io/AISW1-1/](https://manbok2028.github.io/AISW1-1/)

2026-12-15에 제공된 미션 원문을 기준으로 프로필 일러스트와 기술 스택 목록 등 누락 항목을 다시 대조했습니다.

## 파일 구조

```text
AISW1-1/
├── index.html       시맨틱 구조와 여섯 영역
├── css/style.css    색상 변수, 레이아웃, 반응형, 다크 모드
├── js/main.js       메뉴, 상태 변경, 검증, GitHub API
├── images/          프로필 일러스트와 스크린샷 3종
├── tests/           GitHub API 상태 전환 모의 테스트
└── README.md        실행 방법과 구현·검증 기록
```

기능 흐름을 한 파일에서 추적하기 쉽도록 JavaScript를 `defer`로 연결했습니다. 프로필은 실제 인물 사진이 아닌 책과 새싹 모양의 직접 제작한 일러스트입니다.

## 실행 방법

저장소를 내려받아 `index.html`을 브라우저에서 열거나 다음처럼 로컬 서버를 실행합니다.

```bash
python -m http.server 8000
```

브라우저에서 `http://localhost:8000`으로 접속합니다. GitHub API와 Google Fonts에는 인터넷 연결이 필요합니다. API 호출이 실패하거나 한도에 도달하면 오류 메시지와 다시 시도 버튼이 나타납니다.

VS Code를 사용할 경우 폴더를 열고 Live Server 확장 프로그램의 **Open with Live Server**로도 확인할 수 있습니다. 이번 검증은 Python 로컬 서버와 내장 브라우저를 사용했으며, VS Code Live Server 및 최신 Chrome에서의 실행은 별도 확인이 필요합니다.

## 필수 요구사항과 기능 흐름

| 항목 | 구현 방식 |
| --- | --- |
| 구조 | `header`, `nav`, `main`, `section`, `article`, `footer`와 앵커 사용; Hero·About·Skills·Projects·Contact·Footer |
| 반응형 | 모바일 우선, 768px·1024px 분기; 네비게이션 Flexbox, 카드 Grid |
| 테마 | 버튼 클릭 → `data-theme` 변경 → `localStorage` 저장 및 다음 방문 시 복원 |
| 모바일 메뉴 | 버튼 클릭 → 열림 상태·`aria-expanded` 변경 → 메뉴 표시 |
| 스크롤 | 60px 이상에서 상단 배경 변경, 300px 이상에서 맨 위 버튼 표시; 앵커는 부드럽게 이동 |
| 스크롤 애니메이션 | `IntersectionObserver` 진입 비율 0.2에서 표시; 지원하지 않으면 바로 표시 |
| 폼 | 입력 및 제출 이벤트 → 이름·이메일·문의 내용 확인 → 오류 또는 확인 메시지 표시 |
| 프로젝트 | `fetch` + `async/await` → `response.ok` 확인 → 로딩·성공·빈 결과·오류/재시도 UI |
| 보너스: 언어 필터 | 불러온 최근 공개 저장소 최대 6개를 `filter()`로 언어별로 표시 |
| 보너스: 타이핑 | 첫 화면의 보조 문구를 순서대로 표시; 동작 줄이기 설정이면 전체 문구를 바로 표시 |
| 보너스: 시스템 테마 | 저장한 사용자 선택이 없으면 기기의 밝기 설정을 따르고 변경을 감지 |

문의 폼은 **연습용**입니다. 유효성만 확인하고 내용을 전송하거나 저장하지 않습니다. 실제 개인정보와 상담 내용을 입력하지 마세요. 실제 상담 접수나 연락처 공개는 별도의 사용자 선택과 서버·개인정보 처리 설계가 필요합니다.

## 디자인 및 기술

- 순수 HTML/CSS/JavaScript, 외부 프레임워크 없음. Noto Sans KR은 Google Fonts에서 선택적으로 불러오며 실패해도 대체 글꼴이 표시됩니다.
- `const`/`let`, 화살표 함수, 템플릿 리터럴, 구조분해, `map`/`forEach`, `addEventListener`, `preventDefault`, `classList` 사용.
- 키보드 포커스 표시, 건너뛰기 링크, 명시적인 폼 라벨, 메뉴의 접근성 상태와 모션 감소 설정을 고려했습니다.

## 검증 현황

- `node --check js/main.js`: 문법 확인.
- `node tests/test-project-states.cjs`: 로딩·성공·빈 결과·403 오류·재시도 및 HTML 이스케이프를 모의 응답으로 확인했습니다. 테스트에만 Node.js 표준 라이브러리를 사용하며 웹사이트에 외부 라이브러리는 필요하지 않습니다.
- 로컬 브라우저: 초기 화면, GitHub 공개 저장소 목록 불러오기, 다크모드 전환과 새로고침 후 유지, 빈 폼의 오류 메시지, 모바일 메뉴 열기·닫기를 확인했습니다.
- 금지된 `var` 선언, `onclick`과 HTML 인라인 `style` 검색: 확인 결과 없음.
- **추가 검증 필요:** API 빈 결과·오류·재시도는 위 모의 테스트로 확인했지만 실제 브라우저 네트워크 조건에서 재현하지는 못했습니다. 정상 폼 입력 후 성공 메시지, 최신 Chrome, VS Code Live Server의 동작도 이번에는 직접 확인하지 못했습니다.
- 세금 설명은 학습용 일반 정보이며 개별 세무 상담 또는 신고 판단을 대체하지 않습니다.

## 제출용 화면 캡처

2026-12-15 로컬 실행 화면입니다. 데스크톱과 다크모드는 1280×800, 모바일은 390×844로 촬영했습니다.

| 데스크톱 | 모바일 | 다크모드 |
| --- | --- | --- |
| ![데스크톱 화면](images/screenshots/desktop.jpg) | ![모바일 화면](images/screenshots/mobile.jpg) | ![다크모드 화면](images/screenshots/dark.jpg) |

## 평가자용 개념 설명

- **시맨틱 HTML**은 `header`, `nav`, `main`, `section`, `footer`처럼 내용의 역할을 명확히 표현해 구조와 접근성을 돕습니다.
- **Flexbox**는 한 줄에 로고와 메뉴를 배치하는 데, **Grid**는 화면 폭에 따라 여러 카드 열을 배치하는 데 사용했습니다.
- `querySelector`로 버튼을 찾고 `addEventListener`로 클릭을 연결합니다. 다크모드에서는 클릭 → 테마 상태 변경 → `data-theme` 반영 순서로 화면이 바뀝니다.
- 화살표 함수와 구조분해는 반복 코드를 간결하게 하고, `map`은 GitHub 저장소 배열을 카드 HTML로 변환합니다. `filter`는 보너스 언어별 보기에 사용합니다.
- `fetch`와 `async/await`는 GitHub 응답을 기다리는 동안 로딩 상태를 보여 주고, 성공·빈 결과·오류에 맞춰 서로 다른 화면을 렌더링합니다.

## Git 활용 계획

`main`에 배포 가능한 결과물을 유지하고, 향후 변경은 `codex/기능명` 브랜치에서 구현·검증 후 병합합니다. `feat:`, `fix:`, `docs:` 등 목적을 알 수 있는 커밋으로 나누고, GitHub Pages의 배포 상태와 URL을 확인합니다.

## 평가자용 1장 보고서

[평가보고서 보기 (PDF 1장)](docs/evaluation-report.pdf) · [수정 가능한 보고서](docs/evaluation-report.md) — 미션 목표, 구현 내용, 확인 결과, 보너스와 남은 한계를 정리했습니다. 실제 이메일 전송 보너스는 사용자의 전송 서비스·수신 주소가 정해지지 않아 아직 연동하지 않았습니다.
