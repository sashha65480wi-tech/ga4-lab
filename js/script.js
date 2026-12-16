'use strict';
// На следующих занятиях здесь можно добавить обработчики учебных событий.
// Google Tag устанавливается отдельно в head каждой HTML-страницы.
const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    document.querySelector('#form-status').textContent =
      'Готово! Учебная форма проверена. Данные никуда не отправлены.';
    form.reset();
  });
}

// Кнопка просмотра программы
const programCta = document.querySelector('#program-cta');

if (programCta) {
  programCta.addEventListener('click', () => {
    // Показываем программу
    document.querySelector('#program-preview').hidden = false;

    // Передаем событие в Google Tag Manager через dataLayer
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'cta_click',
      button_name: 'program',
      page_section: 'hero'
    });
  });
}

