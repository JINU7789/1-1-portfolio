# JINU | Portfolio

Codyssey 본과정 미션 1-1 "나를 소개하는 웹페이지" 과제입니다.
React 같은 라이브러리 없이 **순수 HTML / CSS / JavaScript**만으로 만든 반응형 자기소개 사이트이며, **이벤트 → 상태 변경 → 화면 업데이트** 흐름을 직접 구현하는 것을 목표로 했습니다.

- **배포 URL**: https://jinu7789.github.io/1-1-portfolio/
- **저장소 URL**: https://github.com/JINU7789/1-1-portfolio

## 사용 기술

| 구분 | 내용 |
|---|---|
| HTML | 시맨틱 태그(header, nav, main, section, article, footer), label for/id, alt |
| CSS | CSS 변수(:root), 다크 테마(`[data-theme="dark"]`), 모바일 퍼스트 반응형(768px / 1024px), Flexbox(네비게이션), Grid `auto-fit` + `minmax`(카드), transition / transform / box-shadow |
| JavaScript | ES6+ (const/let, 화살표 함수, 구조분해 할당, 템플릿 리터럴, 스프레드), map / forEach / filter / every, addEventListener, classList, localStorage, fetch + async/await, IntersectionObserver |
| 배포 | GitHub Pages |

## 주요 기능

1. **햄버거 메뉴**: 모바일에서 ☰ 버튼으로 메뉴 열고 닫기, 메뉴 클릭 시 자동으로 닫힘
2. **부드러운 스크롤**: 메뉴 클릭 시 해당 섹션으로 부드럽게 이동 (`preventDefault` + `scrollIntoView`)
3. **스크롤 반응**: 일정 거리 이상 스크롤하면 헤더 배경이 생기고, 맨 위로 버튼이 나타남
4. **다크 모드**: 🌙 / ☀️ 버튼으로 전환, localStorage에 저장해 새로고침 후에도 유지
5. **연락 폼 검증**: 필수값과 이메일 형식 검사, 칸 아래 에러 메시지, 성공 메시지
6. **GitHub API 연동**: `/users/JINU7789/repos`를 받아 프로젝트 카드로 표시. 로딩 / 성공 / 에러(재시도 버튼, 403 요청 한도 안내) / 빈 상태를 상태 변수 하나와 render 함수로 관리
7. **스크롤 애니메이션**: IntersectionObserver로 섹션이 화면에 들어오면 떠오르며 나타남

### 보너스

- **시스템 다크 모드 감지**: 직접 고른 적이 없으면 OS의 다크 모드 설정(`prefers-color-scheme`)을 따름
- **타이핑 효과**: Hero 소개 문장이 한 글자씩 써지고 지워지며 반복 (`prefers-reduced-motion` 사용자는 제외)
- **언어별 필터**: 저장소 언어로 필터 버튼을 자동 생성, 누르면 해당 언어 카드만 표시
- **Formspree 전송**: 검증을 통과한 폼 내용을 Formspree로 실제 전송 (전송 중 버튼 비활성화, 실패 메시지)

## 기준값

| 항목 | 값 | 위치 |
|---|---|---|
| 헤더 배경 변경 | 스크롤 **60px** 이상 | `js/main.js` `HEADER_SCROLL_THRESHOLD` |
| 맨 위로 버튼 표시 | 스크롤 **300px** 이상 | `js/main.js` `SCROLL_TOP_THRESHOLD` |
| 스크롤 애니메이션 | 요소가 **20%(threshold 0.2)** 보이면 | `js/main.js` `OBSERVER_THRESHOLD` |
| 반응형 구간 | 768px(태블릿), 1024px(데스크톱) | `css/style.css` |

## 스크린샷

### 데스크톱
![데스크톱 화면](images/screenshots/desktop.png)

### 모바일
![모바일 화면](images/screenshots/mobile.png)

### 다크 모드
![다크 모드 화면](images/screenshots/dark.png)

## 폴더 구조

```
1-1-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   ├── profile.svg
│   └── screenshots/
└── README.md
```

## 실행 방법

별도 설치나 빌드 없이 `index.html`을 브라우저로 열거나, VS Code Live Server로 실행합니다.
GitHub API는 로그인 없이 시간당 60회까지 호출할 수 있어, 새로고침을 너무 자주 하면 잠시 에러 화면(재시도 버튼)이 나타날 수 있습니다.
