import {uploadPhoto} from './api.js';
import {showUploadMessage} from './upload-message.js';
import {resetImageEditor} from './image-editor.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const closeButton = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');
const FILE_TYPES = ['jpg', 'jpeg', 'png'];

const preview = uploadForm.querySelector('.img-upload__preview img');
const effectPreviews = uploadForm.querySelectorAll('.effects__preview');

let photoUrl = null;

const showSelectedPhoto = () => {
  const file = uploadInput.files[0];

  if (!file) {
    return;
  }

  const fileName = file.name.toLowerCase();
  const isValid = FILE_TYPES.some((type) => fileName.endsWith(`.${type}`));

  if (!isValid) {
    return;
  }

  if (photoUrl) {
    URL.revokeObjectURL(photoUrl);
  }

  photoUrl = URL.createObjectURL(file);
  preview.src = photoUrl;

  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = `url("${photoUrl}")`;
  });
};
let isSubmitting = false;

const setSubmitting = (value) => {
  isSubmitting = value;
  submitButton.disabled = value;
  closeButton.disabled = value;
};

const pristine = new window.Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'form-error'
});

const onDocumentKeydown = (evt) => {
  if (evt.key === 'Escape' && !isSubmitting) {
    evt.preventDefault();
    closeForm();
  }
};

function openForm() {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
}

function closeForm() {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  uploadForm.reset();
  resetImageEditor();
  if (photoUrl) {
    URL.revokeObjectURL(photoUrl);
    photoUrl = null;
  }

  preview.src = 'img/upload-default-image.jpg';

  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = '';
  });
  pristine.reset();
  uploadInput.value = '';
  document.removeEventListener('keydown', onDocumentKeydown);
}

uploadInput.addEventListener('change', () => {
  if (!uploadInput.files.length) {
    return;
  }

  showSelectedPhoto();
  openForm();
});
closeButton.addEventListener('click', (evt) => {
  evt.preventDefault();
  closeForm();
});


const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

const getHashtags = (value) => value.trim().toLowerCase().split(/\s+/).filter(Boolean);

const validateHashtags = (value) => {
  const hashtags = getHashtags(value);
  const hashtagPattern = /^#[a-zа-яё0-9]{1,19}$/i;

  return hashtags.length <= 5 &&
    hashtags.every((hashtag) => hashtagPattern.test(hashtag)) &&
    new Set(hashtags).size === hashtags.length;
};

pristine.addValidator(
  hashtagsInput,
  validateHashtags,
  'Не более 5 уникальных хэштегов. Каждый начинается с #, содержит только буквы и цифры, максимум 20 символов.'
);

pristine.addValidator(
  descriptionInput,
  (value) => value.length <= 140,
  'Комментарий не должен превышать 140 символов'
);

uploadForm.addEventListener('submit', async (evt) => {
  evt.preventDefault();

  if (isSubmitting || !pristine.validate()) {
    return;
  }

  const data = new FormData(uploadForm);
  setSubmitting(true);

  try {
    await uploadPhoto(data);
  } catch (error) {
    setSubmitting(false);
    showUploadMessage('error');
    return;
  }

  setSubmitting(false);
  closeForm();
  showUploadMessage('success');
});

[hashtagsInput, descriptionInput].forEach((input) => {
  input.addEventListener('keydown', (evt) => {
    if (evt.key === 'Escape') {
      evt.stopPropagation();
    }
  });
});
