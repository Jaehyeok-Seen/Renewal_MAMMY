# 가족 건강 관리 플랫폼 (MVP)
이 프로젝트는 기능 구현 이전에
문제 정의와 사용자 불편함을 중심으로 기획되었다.

## 1. 프로젝트 소개
이 프로젝트는 '건강을 대신 관리해야 하는 보호자'를 위한  
가족 건강 관리 플랫폼의 MVP입니다.

병원·약국에서 받은 문서를 기반으로  
병원 기록, 복약, 의료비, 보험 청구 준비까지  
한 번에 정리하는 것을 목표로 합니다.

## 2. 타겟 사용자
- 유아·아동을 키우는 부모 (특히 어머니)
- 부모님을 케어하는 보호자

## 3. 해결하려는 문제
- 병원 기록이 종이/사진으로 흩어져 있음
- 보험 청구 시 어떤 서류가 필요한지 매번 헷갈림
- 가족 건강 기록을 기억에 의존하고 있음

## 4. 핵심 컨셉
- Document-driven Health Platform
- 문서 업로드 → 자동 기록 생성 → 행동 유도

## 5. MVP 주요 기능
- 가족 프로필 관리
- 병원 문서 업로드 및 방문 기록 생성
- 복약 관리
- 예방접종/건강 체크리스트
- 의료비 기록 및 보험 청구 준비
- 가족 건강 리포트
- 커뮤니티 (정보 공유/공감)

## 6. 기술 스택
- **Frontend**: Vite + React (JavaScript)
- **UI**: shadcn/ui
- **상태 관리**: (추후 결정)

## 7. 프로젝트 구조

```
src/
├── app/                # 라우팅 / 앱 엔트리
│   ├── App.jsx
│   └── router.jsx
│
├── pages/              # 페이지 단위 (Vue의 views 역할)
│   ├── Home/
│   │   ├── Home.jsx
│   │   └── home.mock.js
│   ├── Documents/
│   │   ├── Documents.jsx
│   │   └── DocumentDetail.jsx
│   ├── Expenses/
│   │   ├── Expenses.jsx
│   │   └── ClaimPrep.jsx
│   ├── Community/
│   │   ├── Community.jsx
│   │   ├── CommunityDetail.jsx
│   │   └── CommunityNew.jsx
│   └── Report/
│       └── Report.jsx
│
├── features/           # 기능(도메인) 단위 로직
│   ├── documents/
│   ├── medications/
│   ├── expenses/
│   ├── community/
│   └── profiles/
│
├── shared/             # 전역 공통
│   ├── ui/             # Button, Card 등 (shadcn/ui)
│   ├── layout/         # Header, BottomTab
│   ├── hooks/
│   ├── utils/
│   └── constants/
│
├── assets/
├── styles/
├── main.jsx
└── index.css
```

## 8. 문서
자세한 기획 문서는 `/docs` 폴더를 참고하세요:
- `01_vision.md` - 프로젝트 비전
- `02_target_user.md` - 타겟 사용자 정의
- `03_problem_definition.md` - 문제 정의
- `04_mvp_scope.md` - MVP 범위
- `05_feature_spec.md` - 기능 명세
- `06_home_and_report.md` - 홈 & 리포트 설계
- `07_future_vision.md` - 미래 비전
