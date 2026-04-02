// Utility for JWT Token
function getJwtToken() {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; jwt=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return localStorage.getItem('jwt');
}

function setJwtToken(token) {
    document.cookie = `jwt=${token}; path=/; max-age=86400`;
    localStorage.setItem('jwt', token);
}

// Toast notification system
function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderLeftColor = type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6';
    toast.innerText = message;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Active link highlighting
document.addEventListener('DOMContentLoaded', () => {
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // Animate stats
    document.querySelectorAll('.stat-number').forEach(counter => {
        const target = +counter.getAttribute('data-target');
        if (target) {
            const increment = target / 50;
            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
        }
    });
});

// Password visibility toggle
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = document.querySelector(`[onclick="togglePassword('${inputId}')"]`);
    if (input.type === 'password') {
        input.type = 'text';
        icon.innerText = '🙈';
    } else {
        input.type = 'password';
        icon.innerText = '👁️';
    }
}

// Password strength
function checkPasswordStrength(val) {
    const bar = document.getElementById('strength-bar');
    if(!bar) return;
    let strength = 0;
    if (val.length > 5) strength += 30;
    if (val.length > 8) strength += 20;
    if (/[A-Z]/.test(val)) strength += 20;
    if (/[0-9]/.test(val)) strength += 30;
    
    bar.style.width = strength + '%';
    bar.style.background = strength > 80 ? '#10b981' : strength > 50 ? '#f59e0b' : '#ef4444';
}
