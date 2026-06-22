
document.addEventListener('DOMContentLoaded', () => {

    
    const items = document.querySelectorAll('.menu-item, .offers-items > div, .daytime-item, .about-content');

    function checkScroll() {
        let triggerBottom = window.innerHeight * 0.8;

        items.forEach(item => {
            let itemTop = item.getBoundingClientRect().top;

            if (itemTop < triggerBottom) {
                item.classList.add('show');
            }
        });
    }

    items.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
    });

    window.addEventListener('scroll', checkScroll);
    checkScroll(); 
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
});


function toggleMenu() {
    const navList = document.getElementById('nav-list');
    if (navList) {
    ا
        if (navList.style.display === 'flex') {
            navList.style.display = 'none';
        } else {
            navList.style.display = 'flex';
        }
    }
}