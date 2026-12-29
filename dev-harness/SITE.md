# 스마트싱스 갤러리 가이드북 사이트 개요 (에이전트 필독)

## 1. 한 문장 요약
**기존 노션(Notion) 기반 스마트싱스 갤러리 문서를 빅테크 공식 문서 구조 + ShoppingThings One UI 디자인 시스템으로 전환한 정적 HTML 가이드북입니다.**

- 배포: GitHub Pages (`smartthingsgallery` 계정, 저장소 루트가 배포 산출물)
- 빌드 단계: 없음 (`index.html`, `docs/`, `css/`, `js/`, `fonts/`, `assets/images/` 그대로 서빙)
- 주요 언어: 한국어

## 2. 디렉터리 구조
```text
SmartThingsGalleryGuidebook/
├── index.html                  # 메인 랜딩 페이지
├── CLAUDE.md                   # AI 에이전트 컨텍스트 진입점
├── one-ui-components.md        # One UI 4.0 컴포넌트 정의서 (25종)
├── css/style.css               # ShoppingThings One UI Design Layer CSS
├── js/
│   ├── app.js                  # 테마·검색·사이드바·모바일 내비·맨위로 FAB
│   └── search-data.js          # 전체 52개 문서 검색 인덱스
├── fonts/
│   └── SamsungSharpSans-Bold.TTF
├── assets/images/
│   ├── brand/                  # SmartThings 로고 SVG
│   ├── home/                   # 메인 히어로/섹션 배너
│   ├── wizard/                 # 빠른 시작 마법사 에셋
│   └── guides/                 # 가이드 카테고리별 이미지 (general/hub/install/map-view)
├── docs/
│   ├── getting-started/        # 스마트홈 입문 가이드 시리즈 (8개)
│   ├── how-to/                 # SmartThings를 쓰는 법 시리즈 (7개)
│   ├── optimization/           # 스마트홈 최적화 기법 (5개)
│   ├── glossary/               # IoT 용어 사전 (12개)
│   ├── devices/                # IoT 디바이스 가이드 (2개)
│   ├── wizard/                 # 빠른 시작 마법사 & Q&A (13개)
│   ├── resources/              # 도움이 되는 사이트 (3개)
│   └── changelog/              # 패치노트 (1개)
└── dev-harness/                # 로컬 검증·미리보기·QA 하네스
```

## 3. 빠른 시작
```powershell
cd dev-harness
npm run doctor        # HTML + 이미지 + 내부 링크 전체 검증
npm run dev           # http://localhost:4173/ 로컬 미리보기
npm run check         # HTML 참조·접근성·구조 검사
npm run audit:images  # 디스크 이미지와 HTML 참조 대조
```
