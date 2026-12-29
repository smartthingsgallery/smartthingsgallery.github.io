# 스마트싱스 갤러리 가이드북 개발 에이전트 수칙

작업을 시작하기 전에 [`SITE.md`](./SITE.md)와 [`docs/design-guidelines.md`](./docs/design-guidelines.md)를 먼저 읽으세요.

## 절대 원칙
1. **빌드/외부 npm 의존성을 추가하지 마세요.** 사이트는 순수 정적 배포이며 하네스도 Node 내장 모듈만 사용합니다.
2. **시맨틱 폴더와 영문 슬러그 파일명을 유지하세요.** 노션 UUID 파일명(`14039cab...html`)이나 해시 이미지명을 다시 만들지 마세요.
3. **One UI 디자인 토큰(`#008DF7`, `--oui-*`, `rounded-3xl`, pill 버튼, 다크모드 짝)을 유지하세요.**
4. **모든 HTML/이미지 수정 후 반드시 `npm run doctor`를 통과(오류 0건)하세요.**
5. **사용자 확인 없이 GitHub에 푸시/배포하지 마세요.**

## 완료 정의 (DoD)
- [ ] `cd dev-harness && npm run doctor` → **오류 0건**
- [ ] 모든 `<img>`에 `alt` 존재, 깨진 로컬 이미지 0건
- [ ] 깨진 내부 링크 0건
- [ ] 다크 모드·모바일(390px) 하단 내비(`.oui-inapp-nav`) 정상 동작
- [ ] `docs/qa-log.tsv`에 점검 결과 기록
