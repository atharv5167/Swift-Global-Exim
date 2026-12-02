const slides = [
  { title: 'Garlic powder', file: 'stock videos/garlic-powder-1080p.webm' },
  { title: 'Onion powder', file: 'stock videos/onion-powder-1080p.webm' },
  { title: 'Turmeric powder', file: 'stock videos/turmeric-powder-1080p.webm' },
  { title: 'Red chilly powder', file: 'stock videos/red-chilli-powder-1080p.webm' },
  { title: 'Other organic powders', file: 'stock videos/organic-powders-1080p.webm' }
];
const video = document.querySelector('.hero-video');
const current = document.querySelector('#slide-current');
const category = document.querySelector('#slide-category');
const progress = document.querySelector('#progress-bar');
let index = 0;
let timer;
let progressFrame;
const duration = 7000;

function loadSlide(nextIndex) {
  index = (nextIndex + slides.length) % slides.length;
  video.classList.remove('is-active');
  video.src = slides[index].file;
  video.load();
  video.play().catch(() => {});
  setTimeout(() => video.classList.add('is-active'), 60);
  current.textContent = String(index + 1).padStart(2, '0');
  category.textContent = slides[index].title;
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
loadSlide(0);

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
