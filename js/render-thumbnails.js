import { showBigPicture } from './big-picture.js';

const picturesContainer = document.querySelector('.pictures');
const pictureTemplate = document
  .querySelector('#picture')
  .content
  .querySelector('.picture');

// Актуальный массив фотографий — нужен обработчику клика, чтобы найти объект по id.
let currentPhotos = [];

const clearThumbnails = () => {
  picturesContainer.querySelectorAll('.picture').forEach((element) => element.remove());
};

const onPicturesClick = (evt) => {
  const thumbnail = evt.target.closest('.picture');

  if (!thumbnail) {
    return;
  }

  evt.preventDefault();

  const photoId = Number(thumbnail.dataset.id);
  const photo = currentPhotos.find(({ id }) => id === photoId);

  if (photo) {
    showBigPicture(photo);
  }
};

picturesContainer.addEventListener('click', onPicturesClick);

/**
 * Отрисовывает миниатюры фотографий в контейнере .pictures.
 * @param {Array<Object>} photos — массив фотографий
 */
const renderThumbnails = (photos) => {
  currentPhotos = photos;

  clearThumbnails();

  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    const pictureElement = pictureTemplate.cloneNode(true);

    const image = pictureElement.querySelector('.picture__img');
    image.src = photo.url;
    image.alt = photo.description;

    pictureElement.querySelector('.picture__likes').textContent = photo.likes;
    pictureElement.querySelector('.picture__comments').textContent = photo.comments.length;

    // Связываем DOM-элемент с объектом данных.
    pictureElement.dataset.id = photo.id;

    fragment.append(pictureElement);
  });

  picturesContainer.append(fragment);
};

export { renderThumbnails };
