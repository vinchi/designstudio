const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;

// 데이터베이스 설정
const db = new sqlite3.Database('database.db');

// 미들웨어 설정
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));
app.use(session({
    secret: 'homepage-marketplace-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }
}));

// 뷰 엔진 설정
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 데이터베이스 테이블 생성
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    email TEXT UNIQUE,
    password TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

    db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    price INTEGER,
    category TEXT,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

    db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    service TEXT,
    package_type TEXT,
    price INTEGER,
    order_id TEXT UNIQUE,
    payment_key TEXT,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
  )`);
});

// 라우트
app.get('/', (req, res) => {
    res.render('index', {
        user: req.session.user,
        title: '홈페이지 마켓플레이스'
    });
});

app.get('/login', (req, res) => {
    res.render('login', {
        title: '로그인 - 홈페이지 마켓플레이스',
        user: req.session.user
    });
});

app.get('/register', (req, res) => {
    res.render('register', {
        title: '회원가입 - 홈페이지 마켓플레이스',
        user: req.session.user
    });
});

app.post('/register', async (req, res) => {
    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    db.run('INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
        [username, email, hashedPassword], function (err) {
            if (err) {
                return res.render('register', {
                    error: '회원가입에 실패했습니다.',
                    title: '회원가입 - 홈페이지 마켓플레이스',
                    user: req.session.user
                });
            }
            res.redirect('/login');
        });
});

app.post('/login', (req, res) => {
    const { email, password } = req.body;

    db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
        if (err || !user) {
            return res.render('login', {
                error: '이메일 또는 비밀번호가 잘못되었습니다.',
                title: '로그인 - 홈페이지 마켓플레이스',
                user: req.session.user
            });
        }

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.render('login', {
                error: '이메일 또는 비밀번호가 잘못되었습니다.',
                title: '로그인 - 홈페이지 마켓플레이스',
                user: req.session.user
            });
        }

        req.session.user = user;
        res.redirect('/');
    });
});

app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

// 카테고리별 페이지
app.get('/detail-page', (req, res) => {
    res.render('detail-page', {
        user: req.session.user,
        title: '상세페이지 제작 - 홈페이지 마켓플레이스'
    });
});

app.get('/logo-design', (req, res) => {
    res.render('logo-design', {
        user: req.session.user,
        title: '로고 디자인 - 홈페이지 마켓플레이스'
    });
});

app.get('/business-card', (req, res) => {
    res.render('business-card', {
        user: req.session.user,
        title: '명함 디자인 - 홈페이지 마켓플레이스'
    });
});

app.get('/signboard-design', (req, res) => {
    res.render('signboard-design', {
        user: req.session.user,
        title: '간판 디자인 - 홈페이지 마켓플레이스'
    });
});

// 결제 관련 라우트
app.post('/payment/request', (req, res) => {
    const { service, package, price } = req.body;

    if (!req.session.user) {
        return res.status(401).json({ error: '로그인이 필요합니다.' });
    }

    // 주문 ID 생성 (실제로는 더 복잡한 로직 필요)
    const orderId = `ORDER_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // 세션에 주문 정보 저장
    req.session.pendingOrder = {
        orderId,
        service,
        package,
        price,
        userId: req.session.user.id,
        createdAt: new Date()
    };

    res.json({
        success: true,
        orderId,
        amount: price,
        orderName: `${service} - ${package}`,
        customerName: req.session.user.username,
        customerEmail: req.session.user.email
    });
});

app.post('/payment/success', (req, res) => {
    const { orderId, paymentKey, amount } = req.body;

    if (!req.session.pendingOrder || req.session.pendingOrder.orderId !== orderId) {
        return res.status(400).json({ error: '유효하지 않은 주문입니다.' });
    }

    // 실제로는 Toss Payments API로 결제 승인 요청을 해야 함
    // 여기서는 시뮬레이션

    // 주문 정보를 데이터베이스에 저장
    const order = req.session.pendingOrder;
    db.run(`INSERT INTO orders (user_id, service, package_type, price, order_id, payment_key, status, created_at) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [order.userId, order.service, order.package, order.price, orderId, paymentKey, 'completed', new Date().toISOString()],
        function (err) {
            if (err) {
                console.error('주문 저장 실패:', err);
                return res.status(500).json({ error: '주문 처리 중 오류가 발생했습니다.' });
            }

            // 세션에서 임시 주문 정보 제거
            delete req.session.pendingOrder;

            res.json({ success: true, message: '결제가 완료되었습니다.' });
        });
});

app.post('/payment/fail', (req, res) => {
    const { orderId, code, message } = req.body;

    // 실패한 주문 정보 로깅
    console.log('결제 실패:', { orderId, code, message });

    // 세션에서 임시 주문 정보 제거
    delete req.session.pendingOrder;

    res.json({ success: false, message: '결제가 취소되었습니다.' });
});

app.listen(PORT, () => {
    console.log(`서버가 포트 ${PORT}에서 실행 중입니다.`);
});