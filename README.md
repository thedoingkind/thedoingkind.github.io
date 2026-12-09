# THE DOING KIND. 공식 홈페이지 (정적 사이트)

빌드 과정 없이 그대로 올리면 되는 HTML/CSS/JS 사이트입니다.

## 파일 구조
```
index.html            페이지 5개(Home·About·Services·Projects·Contact) 내용이 모두 여기 있음
favicon.svg           브라우저 탭 아이콘
assets/style.css      디자인(색·글꼴·레이아웃)
assets/app.js         메뉴 전환, 이메일 복사, 문의 폼
assets/logo-mark.svg  공식 TDK 아이콘(흰색판 — 어두운 헤더·푸터용, 배번 테두리+핀 4개+TDK)
```
- 주소는 thedoingkind.kr/#about 처럼 #뒤 이름으로 페이지가 바뀝니다(별도 서버 설정 불필요).

## 자주 하는 수정
- **문구 바꾸기**: index.html에서 해당 문장을 찾아 글자만 고치면 됩니다.
- **로고**: 공식 로고 파일(Drive 「더두잉카인드 (TDK) 브랜드 자료」)의 `icon_white`를 헤더·푸터에, `icon_color`를 파비콘(종이색 바탕)에 씁니다. 흰 바탕에 쓸 때는 `TDK_logo_icon_color.svg`로 바꾸면 되고, 반전 필터는 쓰지 않습니다(로고 규칙: 늘이기·기울이기·색 바꾸기 금지).
- **색 바꾸기**: assets/style.css 맨 위 `--ink`, `--paper`, `--accent` 세 값.
- **프로젝트 추가**: index.html의 `<article class="arc">` 한 덩어리를 복사해 붙이고 내용 수정.

## 배포 — 가장 쉬운 방법: Cloudflare 드래그 앤 드롭
1. Cloudflare 가입·로그인 → 왼쪽 **Workers & Pages**
2. **Create application** → **Get started** → **Drag and drop your files**
3. 프로젝트 이름(예: thedoingkind) 입력 → 이 폴더(또는 thedoingkind-site.zip)를 끌어다 놓기 → **Deploy**
4. `thedoingkind.pages.dev` 같은 주소가 바로 생김 → SPOEX 신청에 임시로 써도 됨
5. 프로젝트 → **Custom domains** → `thedoingkind.kr` 추가 → 안내대로 도메인 구입처(가비아 등)의 DNS(또는 네임서버) 변경. 반영까지 수 분~수 시간.
- 수정 후 재배포: 같은 프로젝트에서 **Create deployment** → 폴더 다시 올리기.

## 다른 방법: GitHub Pages
새 저장소에 이 폴더 안 파일을 그대로 올림 → Settings → Pages → Branch `main` / root 선택 → Save.

## 문의 폼에 대해
지금은 서버가 없어서 '문의 메일 작성하기'를 누르면 입력 내용이 담긴 메일 창이 열립니다(메일 앱이 없으면 화면에 내용이 나와 복사 가능).
폼에서 바로 접수되게 하려면 Formspree·Tally 같은 무료 폼 서비스를 연결하면 됩니다.

## 사진 출처 (Unsplash License: 상업적 사용 무료, 출처 표기 의무 없음 — 화면에는 예의상 표기)
| 파일 | 위치 | 사진가 | 원본 |
|---|---|---|---|
| assets/images/hero-rain-run.jpg | Home 첫 화면 | Ayla Meinberg | https://unsplash.com/photos/uKZr44AI9OQ |
| assets/images/swim-start.jpg | Home 중간 | Jon Del Rivero | https://unsplash.com/photos/AjF5fv4-a2U |
| assets/images/transition.jpg | About | Janik Presser | https://unsplash.com/photos/6BKq8poFusE |
| assets/images/trail.jpg | Services | Markus Spiske | https://unsplash.com/photos/aXpvGGu1fNs |

- 모두 해외 대회·거리 사진이며 더두잉카인드나 고객사의 활동 사진이 아님. 실제 현장 사진이 생기면 같은 파일명으로 덮어쓰면 바로 교체됨.
- 사진은 CSS에서 흑백 처리(grayscale)해 톤을 맞춤. 컬러로 쓰려면 style.css의 `.photo img`, `.hero-img`의 filter를 지우면 됨.

## 디자인 메모 (v8, 12/9)
- 방향: 율미 님이 좋다고 한 OFF:FORM의 원리(거대한 압축 대문자 + 작은 자간 라벨, 어두운 바탕의 은은한 브랜드색 빛, 크림/다크 섹션 교차, 번호 카드)를 우리 색(잉크·크림·주황)으로 재해석. 레이아웃·카피·로고는 가져오지 않음.
- 큰 제목: Archivo 900 압축(62%) 대문자. 라벨: Archivo 자간 넓힌 대문자. 한글 큰 제목: **Wanted Sans**(jsDelivr 웹폰트, SIL OFL 1.1) / 한글 본문: Pretendard.
- 움직임은 스크롤 시 은은하게 나타나는 효과(.rv)만.
