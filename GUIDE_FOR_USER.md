# Spring Boot & React 학습 가이드

이 프로젝트는 User의 요청에 따라 **Spring Boot (백엔드)** + **React (프론트엔드)** 기술 스택을 학습하며 리뉴얼하도록 구성되었습니다.

## 1. 백엔드 구조 (Backend Structure)

백엔드는 `backend` 폴더 안에 위치하며, 요청이 들어오면 `Controller -> Service -> Mapper -> DB` 순서로 처리됩니다.

### 📂 폴더 설명
- **backend/**: Spring Boot 백엔드 프로젝트
- **frontend/**: React 프론트엔드 프로젝트
- **docs/**: 기획 문서


## 2. 개발 흐름 (Workflow)

기능 하나를 만들 때 보통 아래 순서로 작업합니다.

1. **DTO 만들기**: 주고받을 데이터 모양 정의 (예: `DocumentDto`)
2. **Mapper 만들기**: DB에서 가져올 데이터 쿼리 메서드 정의 (Interface)
3. **Service 만들기**: 비즈니스 로직 작성
4. **Controller 만들기**: URL 주소 연결 (`/api/documents` 등)
5. **Frontend(React) 연동**: Axios로 Controller 호출

## 3. 실행 방법

### 백엔드 (Spring Boot)
1. IDE(IntelliJ, VS Code 등)에서 `backend` 폴더를 프로젝트로 엽니다.
2. `pom.xml`이 `Load Maven Changes` 되도록 합니다.
3. `RenewalApplication.java` 파일을 열고 실행(Run) 버튼을 누릅니다.
4. `http://localhost:8080` 에서 서버가 돕니다.

### 프론트엔드 (React)
1. 터미널을 열고 프로젝트 루트(`Renewal_MAMMY`)에서 `cd frontend`를 입력하여 이동합니다.
2. `npm install` (이미 되어있다면 생략 가능)
3. `npm run dev` 실행.
4. `http://localhost:5173` 에서 화면을 봅니다.

## 4. 학습 예제 제안

가장 먼저 만들 기능으로 **"테스트용 데이터 조회"**를 추천합니다.
`HelloController`를 만들어 브라우저에 "Hello Spring"을 띄워보세요.
