import {createPhotos} from './data.js';
import {renderPhotos} from './render-photos.js';
import {initBigPicture} from './big-picture.js';
import './form.js';
import {initFilters} from './img-filters.js';

const photos = createPhotos();

getPhotos()
  .then((photos) => {
    renderPhotos(photos);
    initBigPicture(photos);
    initFilters(photos);
  })
  .catch(() => {
    loadError.textContent = 'Не удалось загрузить фотографии. Обновите страницу, чтобы попробовать снова.';
    setTimeout(() => {
      loadError.textContent = '';
    }, LOAD_ERROR_DURATION);
  });
