const COMMENTS_PER_PORTION = 5;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const closeButton = bigPicture.querySelector('.big-picture__cancel');
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');

// Состояние текущего просмотра.
let currentComments = [];
let shownCommentsCount = 0;

/**
 * Создаёт DOM-элемент одного комментария.
 * @param {Object} comment — { avatar, message, name }
 * @returns {HTMLLIElement}
 */
const renderComment = ({ avatar, message, name }) => {
  const commentItem = document.createElement('li');
  commentItem.classList.add('social__comment');

  const avatarImage = document.createElement('img');
  avatarImage.classList.add('social__picture');
  avatarImage.src = avatar;
  avatarImage.alt = name;
  avatarImage.width = 35;
  avatarImage.height = 35;

  const text = document.createElement('p');
  text.classList.add('social__text');
  text.textContent = message;

  commentItem.append(avatarImage, text);
  return commentItem;
};

/**
 * Обновляет счётчик показанных комментариев.
 */
const updateCommentsCounter = () => {
  commentCountBlock.innerHTML =
    `${shownCommentsCount} из <span class="comments-count">${currentComments.length}</span> комментариев`;
};

/**
 * Показывает следующую порцию комментариев (до 5 штук).
 * Если комментарии закончились — прячет кнопку «Загрузить ещё».
 */
const showNextComments = () => {
  const portion = currentComments.slice(
    shownCommentsCount,
    shownCommentsCount + COMMENTS_PER_PORTION,
  );

  const fragment = document.createDocumentFragment();
  portion.forEach((comment) => {
    fragment.append(renderComment(comment));
  });

  socialComments.append(fragment);
  shownCommentsCount += portion.length;

  updateCommentsCounter();

  if (shownCommentsCount >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  }
};

const onCommentsLoaderClick = () => {
  showNextComments();
};

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    closeBigPicture();
  }
}

function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
  closeButton.removeEventListener('click', closeBigPicture);
  commentsLoader.removeEventListener('click', onCommentsLoaderClick);
}

/**
 * Открывает окно полноразмерного просмотра для переданной фотографии.
 * @param {Object} photo — { url, description, likes, comments }
 */
const showBigPicture = (photo) => {
  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;
  likesCount.textContent = photo.likes;
  socialCaption.textContent = photo.description;

  // Сбрасываем состояние и очищаем предыдущие комментарии.
  currentComments = photo.comments;
  shownCommentsCount = 0;
  socialComments.replaceChildren();

  // Показываем блоки, скрытые в прошлом домашнем задании.
  commentCountBlock.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');

  // Сразу выводим первую порцию (5 штук или меньше, если их всего меньше).
  showNextComments();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
  closeButton.addEventListener('click', closeBigPicture);
  commentsLoader.addEventListener('click', onCommentsLoaderClick);
};

export { showBigPicture };
