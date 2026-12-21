# PROJECT SELECT

게임/XR 클라이언트 개발 직무 지원을 위한 개발자 포트폴리오 웹사이트다. 리듬게임의 메뉴 탐색 경험을 재해석해 실제 문제 해결 과정과 기술적 기여를 빠르게 전달하고, 웹 개발 역량도 보조적으로 보여주는 것을 목표로 한다. 저장소 이름은 `Portfolio_Web`이다.

타이틀 → 모드 선택 → 프로젝트 선택 → 상세로 이어지는 첫 UI 초안을 구현했다. 브라우저에서 네이비·청록·보라 색상, 패널 배치, 프로젝트 선택과 전환을 확인할 수 있다.

## 프로젝트 문서

- [제작 기획서 v1.0](./인터랙티브%20개발자%20포트폴리오%20-%20제작%20기획서%20v1.0.md): 목적, 화면 구성, 디자인 방향, 전체 구현 순서와 미확정 사항.
- [AGENTS.md](./AGENTS.md): 이후 Codex 작업에 적용할 프로젝트 지침.

## 현재 진행 상태

**로컬에서 실행 가능한 첫 UI 초안이다.** 타이틀, PROJECTS / CAREER / PROFILE 모드 선택, 선곡형 프로젝트 목록, 상세 팝업과 Quick View를 제공한다. 배포는 진행하지 않았다.

## 실행

Node.js 22.22 이상과 pnpm 11.25를 사용한다. 이번 검증 환경은 Node 24.24.0, pnpm 11.25.0이다.

```powershell
cd C:\mokapbar\Portfolio\Portfolio_Web
pnpm install
pnpm dev
```

로컬 주소는 [http://127.0.0.1:5173/](http://127.0.0.1:5173/)이며 `127.0.0.1`에만 바인딩한다. 5173 포트가 이미 사용 중이면 서버는 다른 포트로 자동 이동하지 않고 종료한다.

```powershell
pnpm build       # TypeScript 검사와 프로덕션 빌드
pnpm preview     # 빌드 결과 확인, 기본 포트 4173
pnpm test:e2e    # 설치된 Microsoft Edge로 실제 브라우저 검증
```

테스트는 Microsoft Edge가 설치된 환경을 전제로 한다. 테스트 시 개발 서버가 없다면 자동 실행한다. 생성되는 `dist/`, `test-results/`, 로그는 Git에서 제외한다.

## 화면과 조작

| 경로 | 내용 |
| --- | --- |
| `/` | 타이틀, Enter Portfolio, View Projects 바로가기 |
| `/modes` | PROJECTS / CAREER / PROFILE 모드 선택 |
| `/projects` | 왼쪽 45% 미리보기, 오른쪽 55% 선곡형 목록 |
| `/projects?view=grid` | 카드형 Quick View, 공유 가능한 URL |
| `/projects?filter=XR&sort=title` | 분류와 정렬을 URL에 유지 |
| `/projects/:slug` | 목록에서 열면 dialog, 직접 방문하면 독립 상세 화면 |
| `/career`, `/profile` | 간단한 정보와 준비 상태를 표시하는 임시 화면 |

- 모드: 방향키로 선택, Enter 또는 카드 클릭으로 진입, Esc로 타이틀 복귀.
- 목록: 마우스를 올리거나 방향키로 선택하면 미리보기 변경. 클릭·Enter로 상세 열기. Home / End로 처음·끝 선택, Esc로 모드 복귀.
- 상세: Esc, 닫기 버튼 또는 데스크톱 배경 클릭으로 닫기. 네이티브 modal dialog가 배경 입력을 차단하고 Tab 포커스를 내부에 유지한다. 닫은 뒤 기존 필터·정렬·선택·스크롤·포커스를 복원한다.
- 모바일: 이미지와 요약을 합친 세로 카드, 전체 화면 상세, 터치 조작을 제공한다.
- Enter 반복 입력은 화면을 연속 실행하지 않는다. 방향키 반복은 목록 이동에 사용할 수 있다. 브라우저 단축키와 입력 컨트롤은 탐색 키 처리에서 제외한다.
- `prefers-reduced-motion` 설정에서는 이동·확대를 제거한다. 사운드는 구현하지 않았으며 기본 무음이다.
- Resume / Contact는 준비 상태를 표시한다. 공개 파일이나 연락처가 없어 가짜 링크를 제공하지 않는다.

## 구성

React 19.3.1, TypeScript 7.1.2, Vite 8.4.4, React Router 8.5.5를 사용한다. 외부 폰트·영상·이미지 요청 없이 시스템 폰트와 직접 작성한 SVG를 사용한다.

```text
src/
  app/App.tsx                 URL 라우팅, 배경 목록과 상세 표시
  features/title/             타이틀
  features/modes/             모드 선택
  features/projects/          목록, 미리보기, 상세 dialog 및 독립 화면
  features/career/            실무 임시 화면
  features/profile/           프로필 임시 화면
  components/                공통 아이콘, 제목, 임시 SVG 비주얼
  data/                      프로젝트, 경력, 프로필 콘텐츠
  hooks/                     초기 포커스와 키보드 입력 범위
  styles/                    색상 토큰, 전환, 반응형 스타일
tests/navigation.spec.ts     실제 브라우저 탐색과 스크린샷 검증
```

프로젝트 정보는 `src/data/projects.ts`에서 수정한다. 최초 데이터는 제작 기획서에 있는 Dimension Traveler, Cell Adventure, 2D Shooter 세 프로젝트다. 기간·팀 규모·개인 기여율은 확인되지 않아 넣지 않았다. 기술 주제는 구현 완료나 해결 성과를 의미하지 않는다. Web 필터는 공개할 데이터가 없어 빈 상태를 제공한다.

## 수행한 검증 — 2026-12-21

- `pnpm build`: TypeScript 검사와 Vite 프로덕션 빌드 성공. 초기 JS gzip 92.32 kB, CSS gzip 7.00 kB. 사용자 환경의 로딩 성능 측정값은 아니다.
- `pnpm test:e2e`: **20건 통과**. 설치된 Edge의 headless 실행, 데스크톱 1440×960과 모바일 390×844 에뮬레이션에서 각각 10건을 수행했다.
- 타이틀 → 모드 → 목록 → 상세 → 닫기, 방향키·Enter·Esc, 반복 Enter 차단, 마우스 및 에뮬레이션된 터치 입력을 확인했다.
- dialog 배경 입력 차단, Tab 순환, 닫기와 브라우저 뒤로 가기 후 포커스 복원, 필터·정렬·선택·스크롤 복원을 확인했다.
- 직접 상세 URL, 새로고침, 뒤로·앞으로 가기, Quick View, 빈 필터, 감소된 모션, 임시 CAREER / PROFILE을 확인했다.
- 타이틀·모드·목록·프로필·상세의 실제 렌더링 스크린샷을 생성하고 타이틀·모드·목록·상세의 배치와 색상을 확인했다. 검사한 화면에서 가로 넘침이 없었다. 스크린샷은 `test-results/desktop-*.png`, `test-results/mobile-*.png`에 남는다.
- 개발 서버의 `http://127.0.0.1:5173/` HTTP 200 응답을 확인했다.

미수행: 실제 모바일 기기, Safari / Firefox, 스크린리더, axe 자동 접근성 검사, 저사양 기기 및 LCP / CLS 측정, 배포 환경 검수. 브라우저 조작 도구는 Windows 프로세스 생성 오류로 실행하지 못해 Playwright와 설치된 Edge로 검증했다. 외부 GitHub는 링크의 주소만 확인했으며 저장소의 구현 내용을 검증하지 않았다.

발견해 수정한 문제는 dialog 종료 후 포커스 누락, 빠른 필터·정렬 변경 시 조건 누락, URL 갱신과 렌더링 사이의 연속 Esc 입력 누락이다.

정적 호스팅에 배포할 때에는 `/projects/:slug` 등의 직접 접속이 `index.html`로 연결되도록 SPA fallback 설정이 필요하다. 배포 설정과 검증은 이번 범위에 포함하지 않았다.

## 확인이 필요한 사항

현재 사이트 작업명은 PROJECT SELECT다. 최종 브랜드명, 이름·활동명, 공개 이력서·연락처, 호스팅과 프로젝트별 최신 구현 상태는 미확정이다. 색상은 기획서 제안을 첫 초안에 적용했다.

- 프로젝트 이미지는 프로젝트 특징을 표현한 임시 SVG이며 실제 플레이 화면이 아니다.
- Dimension Traveler의 리메이크 진행 상태와 GitHub 주소는 기획서 기준이다. 각 기능의 완료 여부와 실제 전환 영상은 확인 후 보강한다.
- Cell Adventure와 2D Shooter의 구현 상태·역할·성과는 확인 후 보강한다. 스냅 중복 문제의 해결을 완료 사실로 쓰지 않았다.
- CAREER는 DN Soft 항목의 존재와 공개 범위 확인 상태만 표시한다. PlayCanvas 경험은 공개 가능한 범위 확인 후 추가한다.
- PROFILE은 관심 분야를 보여주는 임시 화면이다. 증빙이 확인되지 않은 수상 이력은 표시하지 않는다.

제작 기획서는 전체 계획을 유지한다. 이 초안의 구현과 검증은 위 기록에 한정되며 전체 제작·콘텐츠 검수 완료를 의미하지 않는다.
