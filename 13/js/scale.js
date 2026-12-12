const STEP = 25;
const MIN = 25;
const MAX = 100;

const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const valueInput = document.querySelector('.scale__control--value');
const previewImage = document.querySelector('.img-upload__preview img');

let currentValue = MAX;

const applyScale = (value) => {
  currentValue = Math.min(MAX, Math.max(MIN, value));
  valueInput.value = `${currentValue}%`;
  previewImage.style.transform = `scale(${currentValue / 100})`;
};

const resetScale = () => {
  applyScale(MAX);
};

smallerButton.addEventListener('click', () => {
  applyScale(currentValue - STEP);
});

biggerButton.addEventListener('click', () => {
  applyScale(currentValue + STEP);
});

export { resetScale };
