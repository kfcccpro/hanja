# AI 수정 가이드

index.html에 화면·디자인·기능·교재 데이터가 있습니다. CLAUDE.md 규칙을 따르며 localStorage 키 hanja_app_v3를 유지합니다. PWA 변경 시 sw.js 버전을 올립니다. 현재 개발 저장소는 kfcccpro/hanja입니다. 기존 사이트의 학습 기록은 도메인이 달라 자동 이전되지 않습니다.

## V3 이후 교재 업데이트
새 교재를 사진/PDF로 이 프로젝트에 제공 → 정확한 쪽수·한자어·훈음·부수·획수 검증 → JSON 교재 팩 작성 → 부모 모드에서 가져오기 또는 BOOK_PACKS에 추가하여 배포. 기존 원본 교재 및 기록의 ID를 바꾸지 않습니다. [형식 안내](BOOK_PACK_GUIDE.md).
