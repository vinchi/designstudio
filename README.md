# 홈페이지 마켓플레이스

한국어 기반의 홈페이지 판매 웹사이트입니다. AI 기술을 활용하여 상세페이지, 로고디자인, 명함디자인, 간판디자인 서비스를 제공합니다.

## 주요 기능

### 🔐 사용자 인증
- 회원가입 및 로그인
- 세션 기반 인증
- 비밀번호 암호화

### 🎨 디자인 서비스
- **상세페이지**: 제품/서비스 소개용 전문 웹페이지
- **로고디자인**: 브랜드 아이덴티티 로고 제작
- **명함디자인**: 비즈니스용 전문 명함 디자인
- **간판디자인**: 매장용 간판 디자인 및 제작

### 🤖 AI 기반 생성
- AI 기술을 활용한 자동 디자인 생성
- 맞춤형 디자인 제안
- 빠른 제작 시간

## 기술 스택

- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Frontend**: EJS, Bootstrap 5, Font Awesome
- **Authentication**: bcryptjs, express-session
- **File Upload**: Multer

## 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 서버 실행
```bash
# 개발 모드
npm run dev

# 프로덕션 모드
npm start
```

### 3. 브라우저에서 접속
```
http://localhost:3000
```

## 프로젝트 구조

```
├── server.js              # 메인 서버 파일
├── package.json           # 프로젝트 설정
├── database.db           # SQLite 데이터베이스 (자동 생성)
├── views/                # EJS 템플릿
│   ├── index.ejs         # 메인 페이지
│   ├── login.ejs         # 로그인 페이지
│   ├── register.ejs      # 회원가입 페이지
│   ├── detail-page.ejs   # 상세페이지 서비스
│   ├── logo-design.ejs   # 로고디자인 서비스
│   ├── business-card.ejs # 명함디자인 서비스
│   ├── signboard-design.ejs # 간판디자인 서비스
│   └── partials/         # 공통 템플릿
│       ├── header.ejs
│       └── footer.ejs
└── public/               # 정적 파일
    ├── css/
    │   └── style.css     # 메인 스타일시트
    └── js/
        └── main.js       # 메인 JavaScript
```

## 주요 페이지

### 메인 페이지 (/)
- 서비스 소개
- 각 디자인 서비스로의 링크
- 사용자 인증 상태 표시

### 로그인/회원가입 (/login, /register)
- 사용자 계정 생성 및 로그인
- 폼 유효성 검사
- 세션 관리

### 서비스 페이지들
- **/detail-page**: 상세페이지 제작 서비스
- **/logo-design**: 로고 디자인 서비스
- **/business-card**: 명함 디자인 서비스
- **/signboard-design**: 간판 디자인 서비스

## 데이터베이스 스키마

### users 테이블
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  email TEXT UNIQUE,
  password TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### products 테이블
```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  description TEXT,
  price INTEGER,
  category TEXT,
  image_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 특징

### 반응형 디자인
- 모바일, 태블릿, 데스크톱 지원
- Bootstrap 5 기반 반응형 레이아웃

### 사용자 경험
- 직관적인 네비게이션
- 시각적 피드백
- 로딩 애니메이션

### 보안
- 비밀번호 해싱 (bcrypt)
- 세션 기반 인증
- CSRF 보호

## 향후 개발 계획

- [ ] 실제 AI 디자인 생성 API 연동
- [ ] 결제 시스템 통합
- [ ] 관리자 대시보드
- [ ] 파일 업로드 기능
- [ ] 이메일 알림 시스템
- [ ] 다국어 지원 확장

## 라이선스

MIT License

## 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 연락처

프로젝트 관련 문의: info@homepage-market.com