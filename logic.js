const bg = document.getElementById('cubes-bg');
const cubeCount = 50;

for (let i = 0; i < cubeCount; i++) {
    const size = Math.floor(Math.random() * 50) + 30;
    const half = size / 2;

    const wrapper = document.createElement('div');
    wrapper.className = 'cube-wrapper';
    wrapper.style.left = `${Math.random() * 95}%`;
    wrapper.style.animationDuration = `${Math.random() * 15 + 15}s`;
    wrapper.style.animationDelay = `-${Math.random() * 20}s`;

    const cube = document.createElement('div');
    cube.className = 'cube';
    cube.style.width = `${size}px`;
    cube.style.height = `${size}px`;
    cube.style.animationDuration = `${Math.random() * 10 + 10}s`;

    const transforms = [
        `translateZ(${half}px)`,
        `rotateY(180deg) translateZ(${half}px)`,
        `rotateY(90deg) translateZ(${half}px)`,
        `rotateY(-90deg) translateZ(${half}px)`,
        `rotateX(90deg) translateZ(${half}px)`,
        `rotateX(-90deg) translateZ(${half}px)`
    ];

    transforms.forEach(t => {
        const face = document.createElement('div');
        face.className = 'face';
        face.style.transform = t;
        cube.appendChild(face);
    });

    wrapper.appendChild(cube);
    bg.appendChild(wrapper);
}

const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Перетаскивание галереи мышкой
const gallery = document.querySelector('.gallery-scroll');
if (gallery) {
    let isDown = false;
    let startX;
    let scrollLeft;

    gallery.addEventListener('mousedown', (e) => {
        isDown = true;
        gallery.classList.add('dragging');
        startX = e.pageX - gallery.offsetLeft;
        scrollLeft = gallery.scrollLeft;
    });

    gallery.addEventListener('mouseleave', () => {
        isDown = false;
        gallery.classList.remove('dragging');
    });

    gallery.addEventListener('mouseup', () => {
        isDown = false;
        gallery.classList.remove('dragging');
    });

    gallery.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - gallery.offsetLeft;
        const walk = (x - startX) * 1.5;
        gallery.scrollLeft = scrollLeft - walk;
    });
}

// Отправка формы FAQ в Google Таблицу
const faqForm = document.getElementById('faq-form');
const faqStatus = document.getElementById('faq-status');
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxDeYgUvKrhrep7xCfrLKK30xPnlQ-9_b1fITvygzvjFMbpCOVT6l-FB-syQCUEWp0S/exec';

if (faqForm) {
    faqForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        faqStatus.textContent = 'Sending...';

        try {
            await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                body: new FormData(faqForm)
            });
            faqStatus.textContent = 'Thank you! Your message has been sent.';
            faqForm.reset();
        } catch (err) {
            faqStatus.textContent = 'Error. Please try again.';
        }
    });
}

// Круглая иконка во вкладке
const faviconLink = document.querySelector('link[rel="icon"]');
if (faviconLink) {
    const img = new Image();
    img.src = faviconLink.href;
    img.onload = () => {
        const size = 64;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');

        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();

        ctx.drawImage(img, 0, 0, size, size);
        faviconLink.href = canvas.toDataURL('image/png');
    };
}