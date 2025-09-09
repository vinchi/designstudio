// 메인 JavaScript 파일

// DOM이 로드되면 실행
document.addEventListener('DOMContentLoaded', function() {
    // 페이지 로딩 애니메이션
    initPageAnimations();
    
    // 폼 유효성 검사
    initFormValidation();
    
    // 스크롤 효과
    initScrollEffects();
    
    // 툴팁 초기화
    initTooltips();
});

// 페이지 애니메이션 초기화
function initPageAnimations() {
    // 카드들에 fade-in 효과 추가
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// 폼 유효성 검사
function initFormValidation() {
    // 회원가입 폼 검사
    const registerForm = document.querySelector('form[action="/register"]');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (password !== confirmPassword) {
                e.preventDefault();
                showAlert('비밀번호가 일치하지 않습니다.', 'danger');
                return false;
            }
            
            if (password.length < 6) {
                e.preventDefault();
                showAlert('비밀번호는 6자 이상이어야 합니다.', 'danger');
                return false;
            }
        });
    }
    
    // 실시간 비밀번호 확인
    const confirmPasswordField = document.getElementById('confirmPassword');
    if (confirmPasswordField) {
        confirmPasswordField.addEventListener('input', function() {
            const password = document.getElementById('password').value;
            const confirmPassword = this.value;
            
            if (confirmPassword && password !== confirmPassword) {
                this.classList.add('is-invalid');
            } else {
                this.classList.remove('is-invalid');
            }
        });
    }
}

// 스크롤 효과
function initScrollEffects() {
    // 스크롤 시 네비게이션 바 배경 변경
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
    
    // 스크롤 시 요소들 애니메이션
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // 관찰할 요소들 선택
    const animateElements = document.querySelectorAll('.service-card, .process-step, .price-option');
    animateElements.forEach(el => observer.observe(el));
}

// 툴팁 초기화
function initTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// 알림 표시 함수
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.top = '20px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '300px';
    
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    // 5초 후 자동 제거
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}

// 로딩 스피너 표시/숨김
function showLoading() {
    const loadingDiv = document.createElement('div');
    loadingDiv.id = 'loading-spinner';
    loadingDiv.className = 'position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center';
    loadingDiv.style.backgroundColor = 'rgba(255,255,255,0.8)';
    loadingDiv.style.zIndex = '9999';
    
    loadingDiv.innerHTML = '<div class="spinner"></div>';
    document.body.appendChild(loadingDiv);
}

function hideLoading() {
    const loadingDiv = document.getElementById('loading-spinner');
    if (loadingDiv) {
        loadingDiv.remove();
    }
}

// Toss Payments 초기화 (테스트 키 사용)
const clientKey = 'test_ck_D5GePWvyJnrK0W0k6q8gLzN97Eoq';
const tossPayments = TossPayments(clientKey);

// 주문 관련 함수들
function orderLogo(type) {
    const prices = { basic: 29000, premium: 59000 };
    const packageNames = { basic: '기본', premium: '프리미엄' };
    
    initiatePayment('로고디자인', packageNames[type], prices[type]);
}

function requestQuote() {
    // 상세페이지는 견적 문의로 처리 (결제 없음)
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        showAlert('상세페이지 제작 견적 요청이 접수되었습니다. 담당자가 곧 연락드리겠습니다.', 'success');
    }, 1500);
}

function orderCard(type) {
    const prices = { basic: 19000, premium: 39000, luxury: 79000 };
    const packageNames = { basic: '기본형', premium: '프리미엄', luxury: '럭셔리' };
    
    initiatePayment('명함디자인', packageNames[type], prices[type]);
}

function orderSignboard(type) {
    const prices = { basic: 199000, led: 349000, neon: 599000, premium: 899000 };
    const packageNames = { basic: '기본 간판', led: 'LED 간판', neon: '네온 간판', premium: '프리미엄 간판' };
    
    initiatePayment('간판디자인', packageNames[type], prices[type]);
}

// 무료 플랜 선택 함수
function selectFreePlan() {
    showAlert('무료 플랜이 선택되었습니다! 기본 기능을 이용하실 수 있습니다.', 'success');
}

// 결제 시작 함수
async function initiatePayment(service, packageType, price) {
    showLoading();
    
    try {
        // 서버에 결제 요청
        const response = await fetch('/payment/request', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                service: service,
                package: packageType,
                price: price
            })
        });
        
        const data = await response.json();
        
        if (!data.success) {
            hideLoading();
            showAlert(data.error || '결제 요청 중 오류가 발생했습니다.', 'danger');
            return;
        }
        
        hideLoading();
        
        // Toss Payments 결제창 호출
        await tossPayments.requestPayment('카드', {
            amount: data.amount,
            orderId: data.orderId,
            orderName: data.orderName,
            customerName: data.customerName,
            customerEmail: data.customerEmail,
            successUrl: `${window.location.origin}/payment-success.html`,
            failUrl: `${window.location.origin}/payment-fail.html`,
        });
        
    } catch (error) {
        hideLoading();
        console.error('결제 오류:', error);
        showAlert('결제 처리 중 오류가 발생했습니다.', 'danger');
    }
}

// 스무스 스크롤
function smoothScrollTo(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// 이미지 지연 로딩
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// 다크 모드 토글 (향후 기능)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// 페이지 로드 시 다크 모드 설정 복원
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}