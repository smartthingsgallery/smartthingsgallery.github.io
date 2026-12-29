# 스마트싱스 갤러리 가이드북 QA 체크리스트

ShoppingThings `qa-checklist.md` 기준을 문서 사이트에 맞게 정리한 점검표입니다.

## 1. 정적 검증 (`npm run doctor`)
- [ ] 모든 HTML에 `<!doctype html>`, `lang="ko"`, 고유 `<title>` 존재
- [ ] 깨진 로컬 링크(`href`, `src`) 0건
- [ ] 깨진 이미지 0건, 모든 `<img>`에 `alt` 속성 존재
- [ ] 노션 원본 태그(`notion-file-block://`, `<callout>`, `<toggle>`, `<columns>`, `<image>`, `<video>`) 잔존 0건

## 2. 디자인 시스템 & UI
- [ ] ShoppingThings One UI 토큰(`#008DF7`, `--oui-*`, `30px` 카드, pill 버튼) 적용
- [ ] `SamsungSharpSans` + `Noto Sans KR` 폰트 정상 로드
- [ ] 다크 모드 토글(`html.dark` / `data-theme`) 및 `localStorage` 유지
- [ ] 모바일(390px)에서 하단 플로팅 캡슐 내비(`.oui-inapp-nav`) 표시 및 가로 스크롤 없음

## 3. 검색 & 내비게이션
- [ ] 헤더 전역 검색창에서 52개 문서 실시간 필터링
- [ ] 브레드크럼(`홈 / 카테고리 / 문서명`) 및 이전·다음 문서 페이저 동작
- [ ] ESC 키로 사이드바/검색 드롭다운 닫기
- [ ] 우하단 맨 위로 FAB(`#scroll-top`) 동작

## 4. 접근성 & 표준
- [ ] `header`, `nav`, `main`, `aside`, `footer` 랜드마크 존재
- [ ] 키보드 포커스 링(`:focus-visible`) 2px 표시
- [ ] `prefers-reduced-motion` 존중
