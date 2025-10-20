// Мобильное меню (простой переключатель)
document.getElementById('burger')?.addEventListener('click', ()=>{
  const nav = document.querySelector('.nav');
  nav.style.display = (nav.style.display === 'flex' ? 'none' : 'flex');
});
// Год в футере
document.getElementById('year').textContent = new Date().getFullYear();

// Мок-отправка формы (замените на реальный fetch при необходимости)
function submitLead(e){
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  console.log('Lead:', data);
  alert('Спасибо! Заявка отправлена. Мы свяжемся с вами в ближайшее время.');
  e.target.reset();
  return false;
}// your code goes here