import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const uploadCancel = uploadForm.querySelector('.img-upload__cancel');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

const HASHTAGS_MAX_COUNT = 5;
const HASHTAG_MAX_LENGTH = 20;
const DESCRIPTION_MAX_LENGTH = 140;
// # + 1..19 символов (буквы латиница/кириллица/ё/цифры)
const HASHTAG_REGEXP = /^#[a-zа-яё0-9]{1,19}$/i;

// --- Pristine --------------------------------------------------------------

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

// --- Валидация хэштегов ---------------------------------------------------

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const validateHashtagsCount = (value) =>
  getHashtags(value).length <= HASHTAGS_MAX_COUNT;

const validateHashtagsUnique = (value) => {
  const tags = getHashtags(value).map((tag) => tag.toLowerCase());
  return new Set(tags).size === tags.length;
};

const validateHashtagsFormat = (value) =>
  getHashtags(value).every((tag) => HASHTAG_REGEXP.test(tag));

pristine.addValidator(
  hashtagsInput,
  validateHashtagsCount,
  `Нельзя указать больше ${HASHTAGS_MAX_COUNT} хэштегов`,
  1,
  false,
);
pristine.addValidator(
  hashtagsInput,
  validateHashtagsUnique,
  'Хэштеги не должны повторяться',
  2,
  false,
);
pristine.addValidator(
  hashtagsInput,
  validateHashtagsFormat,
  `Хэштег должен начинаться с # и содержать до ${HASHTAG_MAX_LENGTH} букв или цифр`,
  3,
  false,
);

// --- Валидация комментария -----------------------------------------------

const validateDescription = (value) =>
  value.length <= DESCRIPTION_MAX_LENGTH;

pristine.addValidator(
  descriptionInput,
  validateDescription,
  `Комментарий не должен превышать ${DESCRIPTION_MAX_LENGTH} символов`,
  1,
  false,
);

// --- Открытие / закрытие формы -------------------------------------------

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    closeForm();
  }
}

function closeForm() {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  // Сброс всех значений формы + поля выбора файла (иначе change не сработает
  // при повторном выборе того же файла).
  uploadForm.reset();
  uploadInput.value = '';

  // Сброс ошибок Pristine (если метод доступен в текущей версии).
  if (typeof pristine.reset === 'function') {
    pristine.reset();
  }

  document.removeEventListener('keydown', onDocumentKeydown);
  uploadCancel.removeEventListener('click', closeForm);
}

function openForm() {
  resetScale();
  resetEffects();

  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
  uploadCancel.addEventListener('click', closeForm);
}

// --- Обработчики ----------------------------------------------------------

const onUploadInputChange = () => {
  if (uploadInput.files.length > 0) {
    openForm();
  }
};

const onFieldKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
};

const onFormSubmit = (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
};

// --- Инициализация --------------------------------------------------------

uploadInput.addEventListener('change', onUploadInputChange);
hashtagsInput.addEventListener('keydown', onFieldKeydown);
descriptionInput.addEventListener('keydown', onFieldKeydown);
uploadForm.addEventListener('submit', onFormSubmit);

export { closeForm };
