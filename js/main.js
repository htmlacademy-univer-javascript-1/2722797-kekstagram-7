import {getPhotos} from './api.js';
import {renderPhotos} from './render-photos.js';
import {initBigPicture} from './big-picture.js';
import './form.js';
import {initFilters} from './img-filters.js';

const LOAD_ERROR_DURATION = 5000;
const loadError = document.querySelector('.data-error');
loadError.remove();

getPhotos()
  .then((photos) => {
    renderPhotos(photos);
    initBigPicture(photos);
    initFilters(photos);
  })
  .catch(() => {
    document.body.appendChild(loadError);
    loadError.textContent = 'Не удалось загрузить фотографии. Обновите страницу, чтобы попробовать снова.';
    setTimeout(() => {
      loadError.remove();
    }, LOAD_ERROR_DURATION);
  });
