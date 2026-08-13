# 안주 원장의 48개월 보육노트

0~48개월 영유아의 발달을 관찰하고 보육 경험을 기록하며, 학부모 교육·교사 연수·원내 회의에서 사용할 발표 자료를 나누는 개인 홈페이지입니다. 별도의 설치나 빌드 없이 GitHub Pages에서 바로 작동합니다.

## 주요 페이지와 파일

- `index.html`: 홈페이지
- `development.html`: 0~48개월 연령별 발달 안내
- `topics.html`: 보육 주제 목록
- `stories.html`: 개인정보를 보호한 현장 이야기
- `presentations.html`: 발표 자료 목록
- `presentation-behavior.html`: 실제로 조작할 수 있는 예시 발표
- `resources.html`: 자료실
- `about.html`: 원장과 보육 철학 소개
- `article-understanding-behavior.html`: 대표 보육 글
- `404.html`: 없는 주소를 열었을 때 보이는 페이지
- `style.css`, `script.js`: 공통 디자인과 모바일 메뉴 기능
- `presentation.css`, `presentation.js`: 발표 화면 전용 디자인과 조작 기능
- `site-config.js`: 사이트명과 소개 문구 공통 설정

## 내 컴퓨터에서 확인하기

가장 간단한 방법은 `index.html`을 더블클릭해 브라우저로 여는 것입니다. 실제 공개 환경과 비슷하게 확인하려면 이 폴더에서 터미널을 열고 다음 중 가능한 명령을 실행합니다.

```text
python -m http.server 8000
```

브라우저 주소창에 `http://localhost:8000`을 입력합니다. 확인을 마치면 터미널에서 `Ctrl + C`를 눌러 종료합니다.

## 새로운 보육 글 추가하기

1. `article-understanding-behavior.html`을 복사해 알아보기 쉬운 영문 파일명으로 저장합니다. 예: `article-language-play.html`
2. `<title>`, 상단 설명, 태그, 날짜와 본문을 새 글에 맞게 바꿉니다.
3. `index.html` 또는 `topics.html`의 카드에서 새 파일로 연결되는 링크를 추가합니다.
4. 콘텐츠 정보는 `제목 / 짧은 설명 / 연령 태그 / 주제 태그 / 종류 / 작성일 / 공개 상태` 순서로 관리하면 같은 글을 연령별·주제별로 다시 작성할 필요가 없습니다.
5. 공개 전 실제 이름이나 개인 기록이 남아 있지 않은지 확인합니다.

## 새로운 발표 자료 추가하기

1. `presentation-behavior.html`을 복사해 새 이름으로 저장합니다.
2. 각 `<section class="slide">` 안의 제목과 내용을 바꿉니다. 슬라이드를 늘리거나 줄여도 번호는 자동 계산됩니다.
3. `presentations.html`에 새 발표 카드와 링크를 추가합니다.
4. 발표 화면은 이전·다음 버튼, 키보드 좌우 방향키, `Home`·`End`, 전체 화면, 인쇄/PDF 저장을 지원합니다.

## 사이트명과 소개 문구 바꾸기

`site-config.js` 한 파일에서 아래 세 값을 수정합니다.

- `name`: 한글 사이트명
- `englishName`: 영문 보조명
- `description`: 소개 문구

브라우저 탭 제목과 검색 설명까지 이름을 완전히 바꾸려면 각 HTML의 `<title>`과 `<meta name="description">`도 함께 수정합니다.

## GitHub Pages에 공개하기

1. 변경한 파일을 GitHub의 `anju8987.github.io` 저장소 `main` 브랜치 루트에 올립니다.
2. GitHub 저장소 페이지에서 **Settings → Pages**로 이동합니다.
3. **Build and deployment**의 Source를 **Deploy from a branch**로 선택합니다.
4. Branch는 `main`, 폴더는 `/(root)`를 선택하고 저장합니다.
5. 잠시 뒤 `https://anju8987.github.io/`에서 확인합니다. 주소가 바로 열리지 않으면 몇 분 뒤 새로고침합니다.

현재 로컬 저장소의 기본 브랜치명이 `master`라면 공개 전에 GitHub Pages 설정에 맞춰 `main`으로 바꾸거나, GitHub에서 사용하는 브랜치와 Pages 설정을 동일하게 맞춰야 합니다.

## 개인정보 보호 — 공개 전 반드시 확인

- 아이의 실명, 얼굴, 생년월일을 공개하지 않습니다.
- 보호자와 교사의 이름, 연락처 등 개인정보를 공개하지 않습니다.
- 특정 아이나 가정을 알아볼 수 있는 사례를 그대로 게시하지 않습니다.
- 출결, 건강, 상담, 발달검사 기록을 게시하지 않습니다.
- 현장 사례는 익명화하거나 여러 사례를 섞어 재구성합니다.
- 사진이나 파일의 이름과 문서 속성에도 개인정보가 남을 수 있으므로 함께 확인합니다.

건강·발달·행동에 관한 글은 진단이나 치료를 대신하지 않습니다. 우려가 지속되거나 일상생활에 큰 어려움이 있는 경우 관련 전문가와 상담하도록 안내합니다.
