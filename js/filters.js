import { renderThumbnails } from './render-thumbnails.js';
import { debounce } from './util.js';

const RANDOM_COUNT = 10;
const DEBOUNCE_DELAY = 500;

const filtersContainer = document.querySelector('.img-filters');
const filtersForm = filtersContainer.querySelector('.img-filters__form');

let sourcePhotos = [];

// --- Стратегии фильтрации ------------------------------------------------

// По умолчанию — изначальный порядок с сервера.
const getDefaultPhotos = () => sourcePhotos.slice();

// 10 случайных неповторяющихся — тасуем копию (Fisher–Yates) и берём 10.
const getRandomPhotos = () => {
  const shuffled = sourcePhotos.slice();

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, RANDOM_COUNT);
};

// Обсуждаемые — по убыванию количества комментариев.
const getDiscussedPhotos = () =>
  sourcePhotos
    .slice()
    .sort((a, b) => b.comments.length - a.comments.length);

const FILTERS = {
  'filter-default': getDefaultPhotos,
  'filter-random': getRandomPhotos,
  'filter-discussed': getDiscussedPhotos,
};

// --- Интерфейс ------------------------------------------------------------

const setActiveButton = (activeButton) => {
  filtersForm
    .querySelectorAll('.img-filters__button')
    .forEach((button) => {
      button.classList.toggle('img-filters__button--active', button === activeButton);
    });
};

// Обновление списка фотографий не чаще раза в 500 мс.
const applyFilterDebounced = debounce((filterId) => {
  renderThumbnails(FILTERS[filterId]());
}, DEBOUNCE_DELAY);

const onFiltersClick = (evt) => {
  const button = evt.target.closest('.img-filters__button');

  if (!button) {
    return;
  }

  // Активную кнопку переключаем сразу — визуальный отклик мгновенный.
  setActiveButton(button);

  // А перерисовку фотографий откладываем, устраняя дребезг.
  applyFilterDebounced(button.id);
};

/**
 * Инициализирует фильтры после загрузки данных с сервера.
 * @param {Array<Object>} photos — данные с сервера
 */
const initFilters = (photos) => {
  sourcePhotos = photos;

  filtersContainer.classList.remove('img-filters--inactive');
  filtersForm.addEventListener('click', onFiltersClick);
};

export { initFilters };
