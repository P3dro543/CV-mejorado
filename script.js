document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function activateNavLink() {
    let scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', activateNavLink);

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

const animatedElements = document.querySelectorAll('.timeline-item, .cert-card, .skill-category, .contact-box');

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(15, 23, 42, 0.95)';
        nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        nav.style.background = 'rgba(15, 23, 42, 0.8)';
        nav.style.boxShadow = 'none';
    }
});

// Typing effect for hero title
const heroTitle = document.querySelector('.hero-title .text-gradient');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }

    setTimeout(typeWriter, 500);
}

const skillBadges = document.querySelectorAll('.skill-badge');
skillBadges.forEach(badge => {
    badge.addEventListener('mouseenter', function() {
        this.style.background = 'linear-gradient(135deg, rgba(99, 102, 241, 0.4), rgba(6, 182, 212, 0.4))';
    });
    
    badge.addEventListener('mouseleave', function() {
        this.style.background = 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(6, 182, 212, 0.2))';
    });
});

function createScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '↑';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);
    `;

    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    scrollBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 6px 20px rgba(99, 102, 241, 0.6)';
    });

    scrollBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 15px rgba(99, 102, 241, 0.4)';
    });
}

createScrollToTop();

// Terminal functionality
const terminalData = {
    education: {
        title: "Educación",
        content: [
            "Diplomado en Tecnologías de la Información",
            "Colegio Universitario de Cartago",
            "Período: 2023 - 2025"
        ]
    },
    certifications: {
        title: "Certificaciones",
        content: [
            "• Inglés B2/C1 - UCR (2022)",
            "• Desarrollo Web - FreeCodeCamp (2023)",
            "• CCNA: Introduction to Networks (2024)"
        ]
    },
    skills: {
        title: "Habilidades Técnicas",
        content: [
            "C#, .NET, Java, Python, JavaScript",
            "SQL, MongoDB, Node.js, React",
            "Git, TailwindCSS"
        ]
    },
    projects: {
        title: "Proyectos",
        content: [
            "1. Sistema Hospital (2025) - Node.js, Express, SQL Server",
            "2. Nova Almacenes (2025) - Java, C#, Python, MySQL",
            "3. NutrsFit (2025) - Python, Tkinter"
        ]
    },
    contact: {
        title: "Información de Contacto",
        content: [
            "📧 Email: pedroromeroav3@gmail.com",
            "📱 Teléfono: +506 6410 7683",
            "📍 Ubicación: San José, Costa Rica",
            "💻 GitHub: p3dro543",
            "💼 LinkedIn: Pedro Romero"
        ]
    },
    about: {
        title: "Sobre Mí",
        content: [
            "Estudiante costarricense apasionado por la programación",
            "y el desarrollo de software. Productor de café de la",
            "Zona de los Santos, combino valores de constancia,",
            "compromiso y atención al detalle en cada proyecto."
        ]
    }
};

const terminalInput = document.getElementById('terminalInput');
const terminalBody = document.getElementById('terminalBody');

if (terminalInput) {
    terminalInput.focus();
    
    terminalInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const command = this.value.trim().toLowerCase();
            processCommand(command);
            this.value = '';
        }
    });
}

function processCommand(cmd) {
    const outputDiv = terminalBody.querySelector('.terminal-output');
    
    // Add command to output
    const cmdLine = document.createElement('p');
    cmdLine.innerHTML = `<span style="color: #4dabf7;">pedro@portfolio:~$</span> ${cmd}`;
    outputDiv.appendChild(cmdLine);
    
    // Process command
    if (cmd === 'help') {
        const helpText = [
            '<p class="info">Comandos disponibles:</p>',
            '<p>  education      - Muestra información educativa</p>',
            '<p>  certifications - Lista las certificaciones</p>',
            '<p>  skills         - Muestra habilidades técnicas</p>',
            '<p>  projects       - Lista los proyectos</p>',
            '<p>  contact        - Información de contacto</p>',
            '<p>  about          - Sobre mí</p>',
            '<p>  clear          - Limpia la terminal</p>',
            '<p>  help           - Muestra este mensaje</p>',
            '<p></p>'
        ];
        outputDiv.innerHTML += helpText.join('');
    } else if (cmd === 'clear') {
        outputDiv.innerHTML = '';
    } else if (terminalData[cmd]) {
        const data = terminalData[cmd];
        outputDiv.innerHTML += `<p class="success">${data.title}:</p>`;
        data.content.forEach(line => {
            outputDiv.innerHTML += `<p>  ${line}</p>`;
        });
        outputDiv.innerHTML += '<p></p>';
    } else if (cmd === '') {
        // Do nothing for empty command
    } else {
        outputDiv.innerHTML += `<p class="error">Comando no reconocido: "${cmd}". Escribe 'help' para ver los comandos disponibles.</p><p></p>`;
    }
    
    // Scroll to bottom
    terminalBody.scrollTop = terminalBody.scrollHeight;
}

// Keep terminal input focused
terminalBody.addEventListener('click', function() {
    terminalInput.focus();
});

window.addEventListener("load", () => {
    window.scrollTo(0, 0);
});


console.log('Portfolio Pedro Romero - Cargado correctamente ✨');
