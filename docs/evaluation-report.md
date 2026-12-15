# 세금길라잡이 포트폴리오 — 평가보고서

## 1. 과제 개요와 목표

국세 학습과 개발 경험을 소개하는 반응형 웹페이지를 순수 HTML·CSS·JavaScript로 구현했습니다. 핵심 학습 목표는 **사용자 행동 → 상태 변경 → 화면 갱신**을 이해하고, GitHub API의 비동기 결과를 상태에 따라 표시하는 것입니다.

## 2. 결과물과 실행 방법

- 저장소: [manbok2028/AISW1-1](https://github.com/manbok2028/AISW1-1) · 사이트: [GitHub Pages](https://manbok2028.github.io/AISW1-1/)
- 로컬: 프로젝트 폴더에서 `python -m http.server 8000` 실행 후 `http://localhost:8000` 접속.
- `index.html`은 구조, `css/style.css`는 반응형 디자인, `js/main.js`는 상호작용과 API, `images/`는 이미지와 [화면 캡처](../images/screenshots/)를 담당합니다.

## 3. 필수 요구사항 설명

| 평가 항목 | 구현 및 설명 |
| --- | --- |
| 구조·디자인 | Hero·About·Skills·Projects·Contact·Footer, 시맨틱 태그·라벨·이미지 대체 텍스트; Flexbox 내비게이션과 Grid 카드, 768/1024px 반응형 |
| 이벤트와 DOM | 햄버거 메뉴, 앵커 이동, 60px 내비게이션 변경, 300px 맨 위 버튼, Observer 임계값 0.2의 스크롤 효과 |
| 상태와 렌더링 | 테마 클릭 → 테마·저장 상태 → 화면 변경; 폼 입력 → 유효성 → 오류 표시; API 요청 → 로딩·성공·빈 결과·오류 UI |
| API·검증 | GitHub 공개 저장소를 `fetch`/`async`/`await`로 가져오고 `map`으로 카드 렌더링; 오류 시 재시도 제공 |
| 제출 증빙 | README에 실행 방법과 기준값, 데스크톱·모바일·다크모드 캡처 3장 제공 |

## 4. 보너스와 확인 결과

언어별 필터(`filter`), 첫 화면 타이핑 효과, 시스템 다크모드 감지를 구현했습니다. 사용자가 직접 고른 테마가 있으면 시스템 설정보다 우선합니다. `node --check js/main.js`와 `node tests/test-project-states.cjs`로 문법 및 API 로딩·성공·빈 결과·403·재시도·필터 빈 결과를 확인했습니다. 브라우저에서 타이핑 문구와 HTML 필터 결과를 확인했으며, 이전 점검에서는 모바일 메뉴와 다크모드 저장도 확인했습니다. 시스템 테마 자동 전환은 실제 브라우저에서 별도 확인이 필요합니다.

**실제 이메일 전송 보너스는 미완료:** 수신 이메일과 Formspree/EmailJS 계정 연결 정보가 필요합니다. 현재 폼은 입력 검증만 하며 내용을 전송·저장하지 않습니다. 실제 개인정보를 입력하지 마세요. 최신 Chrome·VS Code Live Server 및 실제 API 오류 조건도 별도 확인이 필요합니다.

## 5. 평가자에게 설명할 핵심

시맨틱 태그는 영역의 역할을 드러내고, Flexbox는 한 줄 배치, Grid는 여러 카드의 반응형 배열에 적합합니다. `querySelector`로 요소를 찾고 `addEventListener`로 사용자 동작을 연결하며, 화살표 함수·구조분해·배열 메서드로 처리합니다. 세금 내용은 일반 학습 정보이며 개별 상담을 대체하지 않습니다.
