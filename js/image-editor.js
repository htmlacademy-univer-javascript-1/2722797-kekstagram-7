const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_STEP = 25;

const effects = {
  chrome: {filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: ''},
  sepia: {filter: 'sepia', min: 0, max: 1, step: 0.1, unit: ''},
  marvin: {filter: 'invert', min: 0, max: 100, step: 1, unit: '%'},
  phobos: {filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px'},
  heat: {filter: 'brightness', min: 1, max: 3, step: 0.1, unit: ''}
};

const uploadForm = document.querySelector('.img-upload__form');
const preview = uploadForm.querySelector('.img-upload__preview img');
const smallerButton = uploadForm.querySelector('.scale__control--smaller');
const biggerButton = uploadForm.querySelector('.scale__control--bigger');
const scaleInput = uploadForm.querySelector('.scale__control--value');
const effectsList = uploadForm.querySelector('.effects__list');
const effectLevel = uploadForm.querySelector('.img-upload__effect-level');
const effectInput = effectLevel.querySelector('.effect-level__value');
const slider = effectLevel.querySelector('.effect-level__slider');

let currentEffect = null;

const setScale = (value) => {
  const scale = Math.min(SCALE_MAX, Math.max(SCALE_MIN, value));
  scaleInput.value = `${scale}%`;
  preview.style.transform = `scale(${scale / 100})`;
};

smallerButton.addEventListener('click', () => {
  setScale(parseInt(scaleInput.value, 10) - SCALE_STEP);
});

biggerButton.addEventListener('click', () => {
  setScale(parseInt(scaleInput.value, 10) + SCALE_STEP);
});

noUiSlider.create(slider, {
  range: {min: 0, max: 1},
  step: 0.1,
  start: 1,
  connect: 'lower'
});

slider.noUiSlider.on('update', (values, handle, unencoded) => {
  if (currentEffect) {
    const level = unencoded[handle];
    effectInput.value = values[handle];
    preview.style.filter = `${currentEffect.filter}(${level}${currentEffect.unit})`;
  }
});

const setEffect = (name) => {
  currentEffect = effects[name] || null;
  effectLevel.classList.toggle('hidden', !currentEffect);

  if (!currentEffect) {
    effectInput.value = '';
    preview.style.filter = '';
    return;
  }

  const {min, max, step} = currentEffect;
  slider.noUiSlider.updateOptions({
    range: {min, max},
    step,
    start: max
  });
};

effectsList.addEventListener('change', (evt) => {
  setEffect(evt.target.value);
});

const resetImageEditor = () => {
  setScale(SCALE_MAX);
  setEffect('none');
};

export {resetImageEditor};
