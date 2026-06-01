// =========================
// MENU MOBILE
// =========================

const menuToggler = document.querySelector('.menu-toggler');
const topNav = document.querySelector('.top-nav');

menuToggler.addEventListener('click', () => {
    menuToggler.classList.toggle('open');
    topNav.classList.toggle('open');
});

// =========================
// FECHAR MENU AO CLICAR
// =========================

document.querySelectorAll('.nav-link').forEach(link => {

    link.addEventListener('click', () => {

        menuToggler.classList.remove('open');
        topNav.classList.remove('open');

    });

});

// =========================
// SCROLL TO TOP
// =========================

const upButton = document.getElementById('up');

upButton.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});

// =========================
// NAVBAR BACKGROUND
// =========================

window.addEventListener('scroll', () => {

    if(window.scrollY > 50){

        topNav.style.background = 'rgba(15,23,42,0.95)';
        topNav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';

    }else{

        topNav.style.background = 'rgba(15,23,42,0.75)';
        topNav.style.boxShadow = 'none';

    }

});

// =========================
// ACTIVE NAV LINK
// =========================

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {

    let current = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if(pageYOffset >= sectionTop - 200){
            current = section.getAttribute('id');
        }

    });

    navLinks.forEach(link => {

        link.classList.remove('active');

        if(link.getAttribute('href') === `#${current}`){
            link.classList.add('active');
        }

    });

});

// =========================
// TYPEWRITER EFFECT
// =========================

const text = "Web Developer";
const typewriter = document.querySelector('.landing-text h3');

let index = 0;

function typeEffect(){

    if(index < text.length){

        typewriter.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect, 70);

    }

}

typewriter.innerHTML = '';
typeEffect();

// =========================
// SCROLL REVEAL ANIMATION
// =========================

const revealElements = document.querySelectorAll(
    '.skill, .portfolio-item, .contact-item, .about-details, .profile-img'
);

function revealOnScroll(){

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const elementTop = element.getBoundingClientRect().top;

        if(elementTop < windowHeight - 100){

            element.classList.add('show');

        }

    });

}

window.addEventListener('scroll', revealOnScroll);

revealOnScroll();

// =========================
// PARTICLES BACKGROUND
// =========================

const header = document.querySelector('header');

for(let i = 0; i < 30; i++){

    const particle = document.createElement('span');

    particle.classList.add('particle');

    particle.style.left = Math.random() * 100 + '%';

    particle.style.animationDuration =
        (Math.random() * 10 + 5) + 's';

    particle.style.animationDelay =
        (Math.random() * 5) + 's';

    particle.style.width =
        particle.style.height =
        (Math.random() * 4 + 2) + 'px';

    header.appendChild(particle);

}

// =========================
// PARALLAX EFFECT
// =========================

window.addEventListener('scroll', () => {

    const scrollPosition = window.pageYOffset;

    document.querySelector('.landing-text').style.transform =
        `translate(-50%, calc(-50% + ${scrollPosition * 0.2}px))`;

});

// =========================
// CURSOR GLOW EFFECT
// =========================

const glow = document.createElement('div');

glow.classList.add('cursor-glow');

document.body.appendChild(glow);

document.addEventListener('mousemove', (e) => {

    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';

});

// =========================
// PRELOADER
// =========================

window.addEventListener('load', () => {

    const preloader = document.querySelector('.preloader');

    if(preloader){

        preloader.classList.add('hide');

        setTimeout(() => {

            preloader.remove();

        }, 500);

    }

});

// =========================
// CONSOLE MESSAGE
// =========================

console.log(`
🚀 Portfolio desenvolvido por Telmo Alves
💻 Web Developer
🌐 github.com/telmovalves
`);

// =========================
// PERFORMANCE IMAGE LOAD
// =========================

const images = document.querySelectorAll('img');

images.forEach(img => {

    img.addEventListener('load', () => {

        img.classList.add('loaded');

    });

});

// =========================
// BUTTON HOVER EFFECT
// =========================

const buttons = document.querySelectorAll('.btn, .portfolio-link');

buttons.forEach(button => {

    button.addEventListener('mouseenter', () => {

        button.style.transform = 'translateY(-5px) scale(1.03)';

    });

    button.addEventListener('mouseleave', () => {

        button.style.transform = 'translateY(0) scale(1)';

    });

});