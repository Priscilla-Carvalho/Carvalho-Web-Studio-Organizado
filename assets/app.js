const menuButton=document.querySelector('.menu-button');const nav=document.querySelector('.main-nav');menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open))});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false')}));
const modal = document.querySelector('#quote-modal');
const quoteForm = document.querySelector('#quote-form');
const firstInput = quoteForm?.querySelector('#name');
const serviceSelect = quoteForm?.querySelector('#type');

function openModal(event) {
  if (serviceSelect && event.currentTarget.dataset.quoteService) {
    serviceSelect.value = event.currentTarget.dataset.quoteService;
  }
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  setTimeout(() => firstInput?.focus(), 80);
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

if (modal) {
  document.querySelectorAll('.open-quote').forEach(button => button.addEventListener('click', openModal));
  modal.querySelector('.modal-close')?.addEventListener('click', closeModal);
  modal.querySelector('.modal-backdrop')?.addEventListener('click', closeModal);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

quoteForm?.addEventListener('submit', event => {
  event.preventDefault();
  const name = firstInput.value.trim();
  const business = quoteForm.querySelector('#business').value.trim();
  const details = quoteForm.querySelector('#details').value.trim();
  const lines = [
    `Olá! O meu nome é ${name}.`,
    business && `Negócio ou ocasião: ${business}`,
    `Serviço: ${serviceSelect.value}`,
    `Sobre o projeto: ${details}`,
    'Gostaria de receber um orçamento.'
  ].filter(Boolean);
  window.open(`https://wa.me/351937052221?text=${encodeURIComponent(lines.join('\n\n'))}`, '_blank', 'noopener');
});
document.querySelectorAll('.year').forEach(y=>y.textContent=new Date().getFullYear());const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const whatsappHelper=document.querySelector('.whatsapp-helper');const whatsappText=document.querySelector('.whatsapp-helper-text');const whatsappMessages=['Olá! 👋','Precisa de ajuda para criar o seu site?'];let whatsappMessageIndex=0;function showWhatsappMessage(){if(!whatsappHelper||!whatsappText)return;whatsappHelper.classList.remove('has-message');whatsappHelper.classList.add('is-visible','is-typing');setTimeout(()=>{whatsappText.textContent=whatsappMessages[whatsappMessageIndex];whatsappMessageIndex=(whatsappMessageIndex+1)%whatsappMessages.length;whatsappHelper.classList.remove('is-typing');whatsappHelper.classList.add('has-message')},650);setTimeout(()=>whatsappHelper.classList.remove('is-visible','has-message'),4200)}if(whatsappHelper){setTimeout(showWhatsappMessage,1200);setInterval(showWhatsappMessage,7000)}
