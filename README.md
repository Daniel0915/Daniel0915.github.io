# 김도형 | 백엔드 엔지니어 포트폴리오

이력서와 경력기술서를 바탕으로 작성한 백엔드 경력 소개와 투자 비서 Agent 사이드 프로젝트를 담은 GitHub Pages 사이트입니다.

## 경로

- `index.html` · About, Skills, Experiences, PROJECT, SIDE PROJECT, Background
- `projects/` · 업무 프로젝트 5개의 사례와 프로젝트별 이전·다음 탐색
- `projects/graphrag/` · 인라인 실행 데모, 요청 순서도, Neo4j 데이터 모델, 종합 평가
- `demos/graphrag/` · 질문을 선택해 대화와 실제 요청 흐름을 재생하는 데모
- `demo-src/` · Vue 데모 소스와 해당 시점의 응답·출처·도구 호출·SSE 기록
- `assets/media/` · [실제 프로젝트](https://github.com/Daniel0915/rag-company-report-py/tree/3fb7442/docs/media)의 화면과 시연 영상

## 실행 기록

2026-12-02에 [원본 앱](https://github.com/Daniel0915/rag-company-report-py/tree/3fb7442)의 `/api/company-report/chat/stream`에서 DeepSeek 에이전트, Top K 6으로 기록했습니다. 공개 데모의 채팅과 요청 흐름은 원본 Vue 컴포넌트를 사용합니다. 질문 선택에 따라 기록된 이벤트를 재생하고, 흐름 상세에는 실제 단계별 시간과 도구에서 제공한 정보를 표시합니다. 공개용 기록에서는 MCP 프로세스 실행 명령을 제외했습니다. Eval 문항은 실제 응답에 원본 프로젝트의 `fact_recall`과 `score_tools`를 적용했습니다. 72문항 종합 평가는 2026-12-01 Opus 채점 실행입니다.

## 빌드와 미리보기

Node.js 22.12 이상에서 실행합니다.

```sh
cd demo-src
npm ci
npm run build
cd ..
python3 -m http.server 4173 --bind 127.0.0.1
```

[로컬 포트폴리오](http://127.0.0.1:4173/) 또는 [실행 데모](http://127.0.0.1:4173/demos/graphrag/)를 엽니다. `demos/graphrag/`의 빌드 결과를 저장소에 포함하므로 GitHub Pages는 `main`의 루트에서 정적 파일을 배포합니다.
