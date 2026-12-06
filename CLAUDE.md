# CLAUDE.md — 태이 한자 학습앱 작업 지침

## 프로젝트

- 초등 4~5학년용 한자 학습·쪽지시험 대비 웹앱.
- 교재: 장원급제Ⅲ 준4급 11~26쪽, 96단어·192개 항목·187개 서로 다른 한자.
- 사용 기기: iPad + Apple Pencil, Galaxy Tab + S펜.
- 배포: GitHub Pages, kfcccpro/hanja, main 브랜치 루트.
- 부모 사용자는 비개발자다. 한국어로 변경 결과와 사용법을 간결하게 설명한다.

## 작업 규칙

1. 수정 요청 범위를 구현하고 필요한 검증을 마치면 한국어로 커밋·푸시한다. 사용자가 계획만 요청했거나 배포를 보류했다면 그 지시를 따른다.
2. 앱 코드는 index.html 한 개(CSS·JS 내장)를 유지한다. 별도 빌드 도구를 도입하지 않는다. PWA의 manifest·sw, icons의 그림, 안내·라이선스 문서는 별도 파일이다.
3. 외부 스크립트는 Hanzi Writer와 기존 Google Fonts만 사용한다. 획 데이터는 명시된 공개 CDN에서 읽는다.
4. 서버·Firebase 없음. 원본 학습 저장 키 hanja_app_v3를 유지하고, 구조 변경 시 마이그레이션한다.
5. BASE_WORDS 원문은 보존한다. 새로운 쉬운 설명은 KID_CHARS/KID_WORDS에 별도로 넣는다. 불확실한 교재 훈·음·획수는 추측으로 바꾸지 않는다.
6. 실존 인물의 말·행동을 실제 사실처럼 만들어 쓰지 않는다. 사용자가 요청한 좋아하는 연예인 활용은 이름을 넣은 ‘상상 예문’으로 표시한다. 실제 인용은 별도 출처를 확인한다.
7. 교재 원본 이미지·학생 정보는 공개 GitHub에 올리지 않는다.

## V4 동작

- 기본 캐릭터 모드와 기존 진지 모드는 body[data-theme]에 따라 변경한다. 두 모드는 진도·포인트를 공유한다.
- 부모 설정: 기본 모드, 학생 선택 허용, 모션 감소, 상상 예문 이름.
- 데이터 흐름: BASE_WORDS → DATA → WL. 교재별 학습 저장, 공통 설정과 지갑 별도 저장.
- sessionWords(start)는 마지막 짧은 날을 이전 단어 복습으로 보충한다.
- 한 단어의 8단계: (획순 관찰 → 6회 쓰기 → 쉬운 글자 이야기·훈음 확인) × 2 → 단어 이해 → 누적 쪽지.
- 수동 ‘3번 읽기’ 및 획수만 세던 쓰기 통과는 없다.
- strictWrite: HanziWriter quiz + 방향·다음 획 비교 검사. markStrokeCorrectAfterMisses=false, acceptBackwardsStrokes=false. 틀린 획·손바닥 입력·중간 취소는 완료로 세지 않는다.
- 쓰기 진행: db.sess.writeV4. 완성한 각 획과 각 반복을 저장한다. card._cleanup으로 타이머·리스너·quiz를 정리한다.
- 훈음은 기기 OS의 손글씨 변환을 이용한다. 앱 자체 OCR이라고 설명하지 않는다. 선택 도움은 heAssist에 별도 기록한다.
- 문장 순차 표시, 한눈에 보기, 모션 감소를 지원한다. 인물명은 HTML escaping/textContent로 삽입한다.
- 부모 채점이 필요한 자유 필기는 누적 쪽지·시험이며, 6회 학습 쓰기의 자동 검증과 구분한다.

## 포인트와 저장

- hanja_app_v4_preferences: 디자인·모션·선호 인물.
- hanja_app_v4_wallet: 교재 전체 공통 적립/지급 기록.
- 글자별 관찰10P + 6회쓰기50P + 뜻소리15P. 단어 이해20P, 누적쪽지20P, 완주50P. 5단어 학습 합계1000P.
- 동일 session rewardId/stage/item은 다시 적립하지 않는다. 교재 전체 합산 하루1000P 상한. 지급 기록은 적립 한도를 되돌리지 않는다.
- 포인트는 로컬 보상 장부이며 송금 기능이 아니다. 실제 지급은 부모가 한다.
- 기존 V3 미완료 세션은 사본을 보관하고 새 6회 쓰기 기준으로 그 차시부터 다시 시작한다.
- 학습·시험 초기화는 공통 포인트 장부를 지우지 않는다.
- notes/qz/he/heAssist의 최근7일 보관 정책을 유지한다.

## 획 데이터

- V4.7부터 고정 strokes/base-ko-v1.json: 한국용 175자, 참고 12자. 추가 교재는 한국용 데이터만 자동 사용. STROKE_AUDIT.md 기준.
- 187자 전체 획수 일치 자료가 있다. 한국 교재 필순 전체를 수작업 대조했다는 뜻은 아니다.
- 자료가 없으면 명시적으로 재시도를 안내하고 통과·포인트 처리하지 않는다.
- STROKE_DATA_LICENSE.txt 및 ARPHICPL.TXT의 출처·라이선스를 보존한다.

## 점검

- inline script를 추출해 node --check, sw.js도 문법 검사.
- 두 모드·부모 설정·기록 보존·중복 적립·하루 상한·일일 합계·부모 지급 장부 검증.
- 획순은 실제 Hanzi Writer 엔진으로 정상 획, 역방향, 다음 획 선행, 점, 무관한 선의 부정 사례를 검증한다.
- 가능하면 브라우저에서 관찰 → 6회쓰기 → 이야기 → 훈음 → 단어 → 쪽지까지 확인한다.
- 실제 태블릿을 테스트하지 않았다면 완료했다고 주장하지 않는다.
- 화면·자산 변경 시 서비스워커 VERSION을 올린다.

## V4.1~V4.3
- 학생 홈은 큰 시작/이어하기, 복습, 시험 점검 중심. 세부 기록은 더 보기 또는 부모 모드에 둔다.
- stepWriteV4: fullDemo()로 진입 시 한 번 전체 획순 시범 후 beginRound(). 데모 도중 실제 쓰기 잠금. 기존 rec.paths와 rec.rounds는 삭제하지 않는다. cleanup에서 데모 RAF 중단. 이후 수동 재생은 기존 획 기록 유지.
- revealText → attachSpeech: 명시적 버튼으로 한국어 OS 음성을 재생, 최대 3어절 단위의 실제 시작 이벤트에 강조. boundary 이벤트 지원 시 어절 세분화. 화면 이탈·숨김 시 정지. 음성 미지원·오류는 텍스트 학습을 막지 않는다.
- TOPIC_EXAMPLES: 원본 96단어의 별도 관심사 예문. 데이터가 없는 주제는 선택하지 않는다. 교재 데이터 원문 및 이전 KID_WORDS 유지.
- db.reviewV41: 교재별 날짜 기반 복습 기록. 첫 학습 다음 날부터, 정답 후 3·7·14일, 오답 후 1일. 동일 단어의 같은 날짜 중복 기록 금지. 최초 간격 복습 정답 스티커는 유지. earnPoints와 연동하지 않는다.

## V4.4 문장 만들기
- 앱 이름 태이 한자. 교재명 장원급제Ⅲ와 기존 KEY/PREF_KEY/WALLET_KEY 유지.
- sentenceHub, sentenceEditor, parentSentences: 학습 완료 단어에서 선택, OS 키보드 받아쓰기 또는 직접 입력, 부모 승인. 자동 AI 판정 없음.
- wallet.sentences와 awards는 같은 localStorage 저장 동작으로 기록. sentenceKey(학습일,교재 ID,단어 ID)로 중복 방지. 재도전 허용, 승인당 50P, 일별 최대 5개. 기본 적립 1000P는 baseToday로 계산, sentence는 별도. 부모 비밀번호 인증 화면을 거치며 부모 모드를 나갈 때 parentOK 초기화.
- 사용자 작성 문장은 esc 또는 textContent로만 화면에 표시. 외부 전송 금지, ChatGPT 검토용 텍스트는 보호자가 식별정보를 제거해 수동 복사. 자동 API 및 녹음은 개인정보·연령 요건·ZDR 및 비밀키 관리 검증 없이는 추가하지 않는다.

## V4.5 해인 도우미
- HAEIN_LINES/HAEIN_GROUPS/haeinSay: 50개 고정 ID, 학습·보상 이벤트에만 연결. 음색이나 음성을 앱 내에서 합성하지 않는다. ID는 H01~R06 범위의 실제 목록에서만 허용.
- IndexedDB taei_haein_assets_v1, assets(id,blob)로 저장. 사용자가 등록한 음성 및 그림을 공개 GitHub, 외부 서비스에 전송하지 않는다. JSON 팩 format=taei-haein-v1, assets=[{id,mime,data(base64)}]. 기존 PREF_KEY, WALLET_KEY, 교재 및 기록 KEY 변경 금지.
- 사용자 동작으로 재생 허용, 음성 1개만 재생, 중요 이벤트 우선. 문장 입력·탭 숨김·화면 전환 시 정지, TTS와 겹치지 않음. 낮은 빈도 기본. 음성 누락 시 말풍선만 표시. 기존 듀오 이미지를 학생 화면에서 사용하지 않는다.

## V4.6 검증 및 백업
- haeinCheckAsset/haeinValidateAssets: 브라우저 media metadata/그림 load 검사 후 IndexedDB 일괄 저장. 검증은 파일이 로딩 가능한지를 확인하며 발음·톤의 검증을 뜻하지 않음. 파일 교체 시 해당 청취 검토 기록 초기화.
- haeinBackupPack: 기기 자산에서 동일 taei-haein-v1 JSON을 내보냄. 별도의 공개 서버, API 호출, URL 다운로드 없음. 기존 20MB 팩 제한 적용. 청취 결과는 taei_haein_review_v1에만 저장하며 학습/포인트 기록과 분리.
- haeinSay는 텍스트 반복 제어와 오디오 간격을 분리. 최고 우선순위 완료/승인/휴식 안내. 재생 중 같은/낮은 우선순위 대사를 표시하지 않아 음성과 문장이 불일치하지 않도록 함. 입력창에서는 말풍선만 허용하고 음성은 차단. 부모 수동 미리 듣기만 학생 음성 사용 설정과 분리.

## V4.7
- 획순: `BASE_STROKE_COUNTS`, `STROKE_REVISION`, `baseStrokeData`, `lessonData`가 원본 교재의 고정 자료를 검증하여 시범과 필기 판정에서 공통 사용한다. 원본 175 한국용, 11 전통자형 참고, 1 점 있는 구자체(者/者) 참고. 참고 자형은 `review:true` 및 출처 라벨 유지. 교재 검증 전 정답으로 확정하지 않는다. 다른 나라 자료 자동 폴백 금지. 원본 출처/라이선스 고지 유지. 새 기준에서 기존 완료 학습은 보존하되 미완성 현재 획은 초기화.
- `oneCharEraseRange` / `bindOneCharErase`: Unicode grapheme 단위로 커서 또는 선택 끝 바로 앞 한 글자만 삭제. IME 조합 중 비활성. `makePad.clearCell`은 지정한 칸만 지움. 기존 학습·지갑·교재·음성 저장 키 불변.
- 낭독 확대는 비용 승인 전 생성하지 않는다. `NARRATION_PLAN.md` 범위·비용 및 향후 별도 교재 음성 팩 설계 참조.

## V4.8 및 인계
- PROJECT_STATE.md/REQUIREMENTS.md/TODO.md/CHANGELOG.md/TEST_REPORT.md와 실제 main 확인. 수정 후 상태·검증·남은 일 갱신.
- taei_lesson_narration_v1 IndexedDB, format=taei-narration-v1. source/ID/교재/버전 일치 시 재생. 안내 대사와 낭독 중복 금지. 자동재생 거부 시 수동 듣기. 기존 50개 팩 유지. 비용 승인 전 유료 생성 금지. NARRATION_PACK_GUIDE.md 참조.
