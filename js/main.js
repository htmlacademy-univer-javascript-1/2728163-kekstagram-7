import { getData } from './api.js';
import { renderThumbnails } from './render-thumbnails.js';
import { initFilters } from './filters.js';
import './form.js';

const showLoadError = (message) => {
  const template = document.querySelector('#error').content.querySelector('.error');
  const element = template.cloneNode(true);

  element.querySelector('.error__title').textContent = message;
  document.body.append(element);

  const close = () => {
    element.remove();
    document.removeEventListener('keydown', onKeydown);
  };

  function onKeydown(evt) {
    if (evt.key === 'Escape') {
      close();
    }
  }

  element.querySelector('.error__button').addEventListener('click', close);
  element.addEventListener('click', (evt) => {
    if (evt.target === element) {
      close();
    }
  });
  document.addEventListener('keydown', onKeydown);
};

getData()
  .then((photos) => {
    renderThumbnails(photos);
    initFilters(photos);
  })
  .catch(() => {
    showLoadError('Не удалось загрузить фотографии. Попробуйте обновить страницу');
  });
