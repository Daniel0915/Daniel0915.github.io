# 김도형 | 백엔드 엔지니어 포트폴리오

경력, 기업 공시 GraphRAG 사례, 가상 공시 데이터로 체험하는 데모를 담은 정적 사이트입니다.

## 미리보기

저장소 루트에서 실행합니다.

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

브라우저에서 [http://127.0.0.1:4173/](http://127.0.0.1:4173/)을 엽니다. 데모는 같은 서버에서 로컬 JSON을 읽습니다.

## GitHub Pages

이 프로젝트를 `Daniel0915.github.io` 저장소에 올린 뒤 GitHub의 **Settings → Pages → Deploy from a branch**에서 `main`과 `/ (root)`를 선택합니다. 빌드 명령이나 환경 변수 없이 `index.html`을 공개합니다. 다른 저장소 이름의 Pages 경로에서도 상대 링크를 사용합니다.

- `index.html` · 경력과 사이드 프로젝트 소개
- `projects/graphrag/` · 프로젝트 실제 화면, 설계, 기여, 평가
- `demos/graphrag/` · 가상 공시와 미리 준비한 질문·답변
- `assets/media/` · 프로젝트 문서에 있던 실제 화면과 MP4로 변환한 시연 영상

경력 섹션 수치는 이력서와 경력기술서에 있는 관측값입니다. GraphRAG의 구현과 평가 근거는 아래 저장소에 있습니다. [기업 공시 RAG 저장소](https://github.com/Daniel0915/rag-company-report-py)
