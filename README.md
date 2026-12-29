# 스마트싱스 갤러리 가이드북

기존 노션(Notion) 문서를 웹 표준 HTML 정적 사이트로 전환한 가이드북 프로젝트입니다.

## 구성 파일
- `index.html`: 가이드북 메인 HTML 구조 및 목차
- `styles.css`: 라이트/다크 테마 및 반응형 레이아웃 스타일
- `script.js`: 테마 전환, 모바일 메뉴, 본문 검색 기능

## GitHub 연결 및 Pages 배포 방법
1. GitHub에서 새 저장소를 생성합니다 (예: `SmartThingsGalleryGuidebook`).
2. 로컬 폴더에서 저장소를 초기화하고 원격 저장소에 연결합니다:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: 스마트싱스 갤러리 가이드북"
   git branch -M main
   git remote add origin https://github.com/<사용자명>/SmartThingsGalleryGuidebook.git
   git push -u origin main
   ```
3. GitHub 저장소의 **Settings > Pages**에서 Source를 `Deploy from a branch`, 브랜치를 `main` / `(root)`로 설정하면 사이트가 배포됩니다.
