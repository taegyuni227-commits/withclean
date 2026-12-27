# 위드크린 공식 홈페이지 (withclean.kr)

정적 HTML/CSS/JS 사이트입니다. 서버·빌드 과정 없이 그대로 배포할 수 있습니다.

## 파일 구성
- `index.html` — 메인 페이지 (시맨틱 HTML, SEO 메타·Open Graph·JSON-LD 포함)
- `styles.css` — 전체 스타일 (모바일·PC 반응형)
- `script.js` — 모바일 메뉴, 업종 탭, FAQ 아코디언, 문자 상담 폼
- `favicon.svg`, `assets/` — 로고·사진·OG 이미지(og-image.jpg 1200×630)·애플 터치 아이콘
- `CNAME` — `withclean.kr` (GitHub Pages 커스텀 도메인용)
- `robots.txt`, `sitemap.xml`

## 연락처 / 링크
- 전화: `tel:01045675315`
- 문자: `sms:01045675315`
- 카카오톡 1:1 오픈채팅: `https://open.kakao.com/o/siQ9Xf3i` (index.html의 카카오톡 버튼 3곳에 직접 연결)

## GitHub Pages 배포
1. 이 폴더 내용을 저장소 루트(또는 `docs/`)에 올리고 Settings → Pages에서 게시 브랜치를 지정합니다.
2. Custom domain에 `withclean.kr` 입력 (저장소 루트의 `CNAME` 파일과 동일).
3. 가비아 DNS 관리에서 아래 레코드 설정:
   - `@` (withclean.kr) → A 레코드 `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` → CNAME `깃허브아이디.github.io`
4. GitHub Pages에서 "Enforce HTTPS" 체크.

## 검색엔진 등록
- 네이버 서치어드바이저 / 구글 서치콘솔에 `https://withclean.kr` 등록 후,
  발급된 소유확인 메타태그를 `index.html`의 주석 위치에 붙여넣습니다.
- `sitemap.xml` 주소(`https://withclean.kr/sitemap.xml`)를 두 곳에 제출합니다.
