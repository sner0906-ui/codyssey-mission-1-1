
# 🪞 SHIN DAMI — Visual Journal & Portfolio

> 🌏 더 크고 넓게 세상을 바라보고 싶은 신다미입니다.
>
> A wider world. A bigger perspective.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

---

## 🌷 프로젝트 소개

**코디세이 AI 올인원 제1기 본과정 | Mission 1-1**

나를 소개하는 웹페이지 처음부터 만들기

순수 HTML, CSS, JavaScript를 활용하여
나의 관심사와 학습 과정, 프로젝트를 소개하는
반응형 포트폴리오 웹사이트를 제작했습니다.

에디토리얼 미니멀리즘을 디자인 콘셉트로 선정하고,
이벤트 → 상태 변경 → 화면 업데이트로 이어지는
웹의 기본 동작 원리를 구현했습니다.

## 🔗 프로젝트 링크

- 🐈‍⬛ [GitHub 저장소](https://github.com/sner0906-ui/codyssey-mission-1-1)
- 🌐 [포트폴리오 바로가기](https://sner0906-ui.github.io/codyssey-mission-1-1/)

🚀 GitHub Pages 배포 완료

## 🧸 사용 기술

| 기술 | 활용 내용 |
|---|---|
| 🧡 HTML5 | 시맨틱 마크업 |
| 💙 CSS3 | Flexbox, Grid, 반응형 디자인 |
| 💛 JavaScript ES6+ | DOM 조작, 이벤트, 비동기 처리 |
| 🐈‍⬛ GitHub API | 프로젝트 목록 연동 |
| 💌 Formspree | 실제 이메일 전송 |
| 💾 LocalStorage | 테마 설정 유지 |
| 🛠️ VS Code & Live Server | 개발 환경 |
| 🚀 GitHub Pages | 웹사이트 배포 |

외부 프레임워크 및 JavaScript 라이브러리 없이 구현했습니다.

## 🪄 주요 기능

- [x] 시맨틱 HTML 및 필수 섹션 구성
- [x] 모바일 퍼스트 반응형 디자인
- [x] 햄버거 메뉴 및 부드러운 스크롤
- [x] 스크롤 감지 및 상단 이동 버튼
- [x] 다크 모드 및 LocalStorage 저장
- [x] IntersectionObserver 등장 애니메이션
- [x] 문의 양식 유효성 검사
- [x] GitHub API 동적 카드 생성
- [x] API 로딩, 성공, 에러, 빈 상태 처리
- [x] API 요청 제한 및 재시도 처리

### ⚙️ 주요 설정값

| 항목 | 기준값 |
|---|---|
| 태블릿 브레이크포인트 | 768px |
| 데스크톱 브레이크포인트 | 1024px |
| 상단 이동 버튼 표시 | 300px 이상 |
| 네비게이션 배경색 변경 | 60px 이상 |
| IntersectionObserver threshold | 0.2 |

## 🦋 이벤트 → 상태 → 렌더링

| 이벤트 | 상태 변경 | 화면 업데이트 |
|---|---|---|
| 🌙 테마 버튼 클릭 | 테마 변경 | 화면 색상 전환 |
| 🐈‍⬛ API 요청 | 로딩·성공·실패·빈 상태 | 프로젝트 목록 변경 |
| 💌 폼 입력 | 유효성 검사 | 오류 메시지 표시 |
| 🗂️ 필터 버튼 클릭 | 선택 언어 변경 | 프로젝트 카드 변경 |

## 🎁 보너스 과제

- [x] GitHub 프로젝트 언어별 필터링
- [x] Hero 타이핑 애니메이션
- [x] Formspree 실제 이메일 전송
- [x] 시스템 다크 모드 자동 감지

## 📂 프로젝트 구조

```text
codyssey-mission-1-1/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
├── screenshots/
│   ├── desktop.png
│   ├── mobile.png
│   └── dark-mode.png
└── README.md
```

## 🚀 실행 방법

1. VS Code에서 프로젝트 폴더를 엽니다.
2. Live Server 확장 프로그램을 설치합니다.
3. index.html을 열고 Go Live를 실행합니다.

별도의 패키지 설치 없이 실행할 수 있습니다.

## 📸 실행 화면

### 💻 Desktop

![Desktop](screenshots/desktop.png)

### 📱 Mobile

![Mobile](screenshots/mobile.png)

### 🌙 Dark Mode

![Dark Mode](screenshots/dark-mode.png)

## 🧪 최종 검증

주요 기능은 코드 구현 여부를 기준으로 표시했으며,
아래 항목은 실제 실행 및 배포 환경에서 확인했습니다.

- [x] 로컬 홈페이지 실행
- [x] GitHub 공개 저장소 업로드
- [x] GitHub Pages 배포
- [x] 공개 홈페이지 접속
- [x] 다크 모드 전환
- [x] 새로고침 후 테마 설정 유지
- [x] 실제 GitHub 프로젝트 목록 표시
- [x] 언어별 프로젝트 필터링
- [x] 문의 양식 유효성 검사
- [x] 실제 이메일 전송 및 수신
- [x] 제출용 스크린샷 3종 저장
- [ ] 나머지 인터랙션 및 API 예외 상태 배포 환경 재검증
- [ ] 이미지 출처 및 사용 권한 최종 확인

## 🐰 Developer

**SHIN DAMI | 신다미**

🎓 Codyssey AI All-in-One 1st

🌱 AI & Software Development Learner

🐈‍⬛ [GitHub](https://github.com/sner0906-ui)

---

### 🌏 A WORLD IN PROGRESS.

더 크고 넓은 세상을 향해, 오늘도 한 걸음씩.

🤍 *Small steps, endless possibilities.*

© 2026 SHIN DAMI
