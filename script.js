const slides = [
  { title: 'Garlic powder', file: 'stock videos/garlic-powder-1080p.webm', poster: 'stock videos/posters/garlic-powder-1080p.webp' },
  { title: 'Onion powder', file: 'stock videos/onion-powder-1080p.webm', poster: 'stock videos/posters/onion-powder-1080p.webp' },
  { title: 'Turmeric powder', file: 'stock videos/turmeric-powder-1080p.webm', poster: 'stock videos/posters/turmeric-powder-1080p.webp' },
  { title: 'Red chilly powder', file: 'stock videos/red-chilli-powder-1080p.webm', poster: 'stock videos/posters/red-chilli-powder-1080p.webp' },
  { title: 'Other organic powders', file: 'stock videos/organic-powders-1080p.webm', poster: 'stock videos/posters/organic-powders-1080p.webp' }
];
const videoLayers = [...document.querySelectorAll('.hero-video')];
const current = document.querySelector('#slide-current');
const category = document.querySelector('#slide-category');
const progress = document.querySelector('#progress-bar');
let index = 0;
let activeLayer = 0;
let timer;
let progressFrame;
const duration = 7000;

function loadSlide(nextIndex) {
  const nextIndexNormalized = (nextIndex + slides.length) % slides.length;
  const nextLayerIndex = activeLayer === 0 ? 1 : 0;
  const nextLayer = videoLayers[nextLayerIndex];
  const currentLayer = videoLayers[activeLayer];
  const nextSlide = slides[nextIndexNormalized];
  let activated = false;
  const activate = () => {
    if (activated) return;
    activated = true;
    index = nextIndexNormalized;
    currentLayer.classList.remove('is-active');
    nextLayer.classList.add('is-active');
    currentLayer.pause();
    activeLayer = nextLayerIndex;
    nextLayer.play().catch(() => {});
    current.textContent = String(index + 1).padStart(2, '0');
    category.textContent = nextSlide.title;
    startProgress();
  };
  nextLayer.classList.remove('is-active');
  nextLayer.poster = nextSlide.poster;
  nextLayer.src = nextSlide.file;
  nextLayer.load();
  nextLayer.addEventListener('canplay', activate, { once: true });
  nextLayer.play().then(activate).catch(() => {});
  window.setTimeout(activate, 2200);
}

function initializeCarousel() {
  const firstSlide = slides[0];
  const firstLayer = videoLayers[0];
  firstLayer.poster = firstSlide.poster;
  firstLayer.src = firstSlide.file;
  firstLayer.load();
  firstLayer.play().catch(() => {});
  current.textContent = '01';
  category.textContent = firstSlide.title;
  startProgress();
}

function startProgress() {
  clearTimeout(timer);
  cancelAnimationFrame(progressFrame);
  const start = performance.now();
  progress.style.width = '0%';
  function tick(now) {
    const amount = Math.min((now - start) / duration, 1) * 100;
    progress.style.width = `${amount}%`;
    if (amount < 100) progressFrame = requestAnimationFrame(tick);
  }
  progressFrame = requestAnimationFrame(tick);
  timer = setTimeout(() => loadSlide(index + 1), duration);
}

document.querySelector('.arrow-prev').addEventListener('click', () => loadSlide(index - 1));
document.querySelector('.arrow-next').addEventListener('click', () => loadSlide(index + 1));
initializeCarousel();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      entry.target.classList.add('is-arrived');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });
document.querySelectorAll('.reveal, .about-section, .contact-section').forEach((element) => revealObserver.observe(element));

const enquiryForm = document.querySelector('#enquiry-form');
const productSelect = document.querySelector('#product-select');
const successMessage = document.querySelector('#form-success');
const whatsappButton = document.querySelector('#whatsapp-button');
const successModal = document.querySelector('#success-modal');
const closeSuccessModal = () => successModal?.classList.remove('is-open');

function enquiryDetails() {
  const data = new FormData(enquiryForm);
  return {
    name: data.get('name') || '',
    phone: (data.get('phone') || '').trim(),
    email: data.get('email') || '',
    product: data.get('product') || '',
    message: data.get('message') || ''
  };
}

function whatsappUrl() {
  const details = enquiryDetails();
  const text = [
    'Hello Swift Global Exim,',
    '',
    `Name: ${details.name}`,
    `WhatsApp: ${details.phone}`,
    `Email: ${details.email}`,
    `Product: ${details.product}`,
    `Requirement: ${details.message}`
  ].join('\n');
  return `https://wa.me/919529486589?text=${encodeURIComponent(text)}`;
}

enquiryForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const details = enquiryDetails();
  const submitButton = enquiryForm.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = true;
  successModal?.classList.add('is-open');
  enquiryForm.reset();
  if (productSelect) productSelect.selectedIndex = 0;
  fetch('https://formsubmit.co/ajax/swiftglobalexports22@gmail.com', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      _subject: 'New Swift Global Exim enquiry',
      _template: 'table',
      Name: details.name,
      WhatsApp: details.phone,
      Email: details.email,
      Product: details.product,
      Requirement: details.message
    })
  }).catch(() => {
    if (successMessage) successMessage.textContent = 'Request received. Please also check WhatsApp if the email service is delayed.';
  }).finally(() => {
    if (submitButton) submitButton.disabled = false;
  });
});

whatsappButton?.addEventListener('click', () => {
  window.open(whatsappUrl(), '_blank', 'noopener,noreferrer');
});

document.querySelector('#success-close')?.addEventListener('click', closeSuccessModal);
document.querySelector('#success-done')?.addEventListener('click', closeSuccessModal);
successModal?.addEventListener('click', (event) => {
  if (event.target === successModal) closeSuccessModal();
});

document.querySelectorAll('[data-product]').forEach((link) => {
  link.addEventListener('click', () => {
    if (productSelect) productSelect.value = link.dataset.product;
  });
});
