import { sendData } from './api.js';
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { resetPreview } from './upload-preview.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const uploadCancel = uploadForm.querySelector('.img-upload__cancel');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

const submitButton = uploadForm.querySelector('.img-upload__submit');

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

  resetScale();
  resetEffects();
  resetPreview();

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

/**
 * Показывает сообщение (успех/ошибка) по шаблону.
 * @param {string} templateId — '#success' или '#error'
 * @param {string} blockSelector — '.success' или '.error'
 * @param {string} buttonSelector — '.success__button' или '.error__button'
 */
const showMessage = (templateId, blockSelector, buttonSelector) => {
  const template = document.querySelector(templateId).content.querySelector(blockSelector);
  const element = template.cloneNode(true);
  document.body.append(element);

  const close = () => {
    element.remove();
    document.removeEventListener('keydown', onKeydown);
  };

  function onKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.stopPropagation();   // не закрываем заодно форму
      close();
    }
  }

  element.querySelector(buttonSelector).addEventListener('click', close);
  element.addEventListener('click', (evt) => {
    if (evt.target === element) {
      close();
    }
  });
  document.addEventListener('keydown', onKeydown);
};

const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  submitButton.disabled = true;

  sendData(new FormData(uploadForm))
    .then(() => {
      closeForm();                       // сброс полей + возврат в исходное состояние
      showMessage('#success', '.success', '.success__button');
    })
    .catch(() => {
      showMessage('#error', '.error', '.error__button');
    })
    .finally(() => {
      submitButton.disabled = false;
    });
};

// --- Инициализация --------------------------------------------------------

uploadInput.addEventListener('change', onUploadInputChange);
hashtagsInput.addEventListener('keydown', onFieldKeydown);
descriptionInput.addEventListener('keydown', onFieldKeydown);
uploadForm.addEventListener('submit', onFormSubmit);

uploadForm.addEventListener('reset', () => {
  resetScale();
  resetEffects();
  resetPreview();
});

export { closeForm };
