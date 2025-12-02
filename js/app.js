document.addEventListener('DOMContentLoaded', function () {
    const body = document.body;
    const isLoggedIn = localStorage.getItem('nordjacket_isLoggedIn') === 'true';

    const orderLink = document.getElementById('nav-order-link');
    const loginLink = document.getElementById('nav-login-link');
    const logoutLink = document.getElementById('nav-logout-link');

    // Atur tampilan menu navbar
    if (orderLink) {
        orderLink.style.display = isLoggedIn ? 'inline-block' : 'none';
    }
    if (loginLink) {
        loginLink.style.display = isLoggedIn ? 'none' : 'inline-block';
    }
    if (logoutLink) {
        logoutLink.style.display = isLoggedIn ? 'inline-block' : 'none';
    }

    // Ubah semua tombol "Login untuk Order" -> "Order Sekarang" setelah login
    const orderCtas = document.querySelectorAll('.js-order-link');
    orderCtas.forEach(function (a) {
        if (isLoggedIn) {
            a.setAttribute('href', 'order.html');
            if (a.dataset.labelLoggedIn) {
                a.textContent = a.dataset.labelLoggedIn;
            }
        } else {
            a.setAttribute('href', 'login.html');
            if (a.dataset.labelLoggedOut) {
                a.textContent = a.dataset.labelLoggedOut;
            }
        }
    });

    const isProtectedPage =
        body.classList.contains('page-order') ||
        body.classList.contains('page-order-success');
    const isLoginPage = body.classList.contains('page-login');

    // Kalau belum login tapi mau ke order / success -> lempar ke login
    if (!isLoggedIn && isProtectedPage) {
        window.location.href = 'login.html';
        return;
    }

    // Kalau sudah login tapi buka login.html -> balik ke home
    if (isLoggedIn && isLoginPage) {
        window.location.href = 'index.html';
        return;
    }

    // Tombol logout
    if (logoutLink) {
        logoutLink.addEventListener('click', function (e) {
            e.preventDefault();
            localStorage.removeItem('nordjacket_isLoggedIn');
            window.location.href = 'index.html';
        });
    }

    // Handle form login (demo sederhana)
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value.trim();

            if (!email || !password) {
                alert('Silakan isi email dan password.');
                return;
            }

            // Set status login
            localStorage.setItem('nordjacket_isLoggedIn', 'true');

            // Arahkan ke halaman order
            window.location.href = 'order.html';
        });
    }
});