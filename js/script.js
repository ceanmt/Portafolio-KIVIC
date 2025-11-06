// Inicialización de AOS
AOS.init({ duration: 800, once: true });

// Navbar scroll
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// Cambio de idioma
function setLang(lang) {
  document.querySelectorAll('[data-es]').forEach(el => {
    const key = lang === 'es' ? 'data-es' : 'data-en';
    const text = el.getAttribute(key);
    if (text) el.textContent = text;
  });
  document.querySelectorAll('.lang-toggle button').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('onclick').includes(lang));
  });
}

// Drawer móvil
function toggleDrawer() {
  document.getElementById('drawer').classList.toggle('open');
}

// FAQ Accordion
function toggleAccordion(el) {
  el.classList.toggle('active');
  const content = el.nextElementSibling;
  content.style.maxHeight = content.style.maxHeight ? null : content.scrollHeight + 20 + "px";
}

// Modo Oscuro
function toggleTheme() {
  const body = document.body;
  const current = body.getAttribute('data-theme');
  const newTheme = current === 'dark' ? 'light' : 'dark';
  body.setAttribute('data-theme', newTheme);
  const icon = document.querySelector('.theme-toggle i');
  icon.classList.toggle('fa-moon');
  icon.classList.toggle('fa-sun');
  localStorage.setItem('theme', newTheme);
}

// Cargar tema guardado
window.addEventListener('load', () => {
  const saved = localStorage.getItem('theme') || 'light';
  document.body.setAttribute('data-theme', saved);
  const icon = document.querySelector('.theme-toggle i');
  icon.classList.add(saved === 'dark' ? 'fa-sun' : 'fa-moon');
});

// WhatsApp Modal
function toggleWhatsApp() {
  document.getElementById('whatsappModal').classList.toggle('open');
}

function sendWhatsApp() {
  const input = document.getElementById('whatsappInput');
  const msg = input.value.trim();
  if (!msg) return;
  const phone = "573215071696";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
  input.value = '';
  toggleWhatsApp();
}
// Ocultar hint cuando el usuario hace scroll
const teamScroll = document.getElementById('teamScroll');
const scrollHint = document.querySelector('.scroll-hint');

if (teamScroll && scrollHint) {
  teamScroll.addEventListener('scroll', () => {
    if (teamScroll.scrollLeft > 50) {
      scrollHint.style.opacity = '0';
      scrollHint.style.pointerEvents = 'none';
    }
  });

  // Reaparecer al hacer hover (opcional)
  teamScroll.addEventListener('mouseenter', () => {
    if (teamScroll.scrollLeft === 0) {
      scrollHint.style.opacity = '0.8';
    }
  });
}