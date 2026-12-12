const EFFECTS = {
  none: {
    min: 0, max: 100, step: 1, start: 100,
    filter: () => '',
  },
  chrome: {
    min: 0, max: 1, step: 0.1, start: 1,
    filter: (v) => `grayscale(${v})`,
  },
  sepia: {
    min: 0, max: 1, step: 0.1, start: 1,
    filter: (v) => `sepia(${v})`,
  },
  marvin: {
    min: 0, max: 100, step: 1, start: 100,
    filter: (v) => `invert(${v}%)`,
  },
  phobos: {
    min: 0, max: 3, step: 0.1, start: 3,
    filter: (v) => `blur(${v}px)`,
  },
  heat: {
    min: 1, max: 3, step: 0.1, start: 3,
    filter: (v) => `brightness(${v})`,
  },
};

const effectsList = document.querySelector('.effects__list');
const effectLevelFieldset = document.querySelector('.img-upload__effect-level');
const effectLevelSlider = effectLevelFieldset.querySelector('.effect-level__slider');
const effectLevelValue = effectLevelFieldset.querySelector('.effect-level__value');
const previewImage = document.querySelector('.img-upload__preview img');

let currentEffect = 'none';
let sliderCreated = false;

function onSliderUpdate() {
  const value = Number(effectLevelSlider.noUiSlider.get());
  effectLevelValue.value = value;

  if (currentEffect !== 'none') {
    previewImage.style.filter = EFFECTS[currentEffect].filter(value);
  }
}

function createSlider() {
  if (sliderCreated) {
    return;
  }

  noUiSlider.create(effectLevelSlider, {
    range: { min: EFFECTS.none.min, max: EFFECTS.none.max },
    start: EFFECTS.none.start,
    step: EFFECTS.none.step,
    connect: 'lower',
  });

  effectLevelSlider.noUiSlider.on('update', onSliderUpdate);
  sliderCreated = true;
}

function setEffect(effectName) {
  currentEffect = effectName;
  const effect = EFFECTS[effectName];

  if (effectName === 'none') {
    effectLevelFieldset.classList.add('hidden');
    previewImage.style.filter = '';
    effectLevelValue.value = '';
    return;
  }

  effectLevelFieldset.classList.remove('hidden');
  createSlider();

  // При переключении фильтра уровень сбрасывается на start
  effectLevelSlider.noUiSlider.updateOptions({
    range: { min: effect.min, max: effect.max },
    start: effect.start,
    step: effect.step,
  });
}

const resetEffects = () => {
  const noneRadio = effectsList.querySelector('#effect-none');
  noneRadio.checked = true;
  setEffect('none');
};

effectsList.addEventListener('change', (evt) => {
  if (evt.target.matches('.effects__radio')) {
    setEffect(evt.target.value);
  }
});

// Инициализация: эффект «Оригинал», слайдер скрыт
setEffect('none');

export { resetEffects };
