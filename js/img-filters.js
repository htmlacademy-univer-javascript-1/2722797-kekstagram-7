import {renderPhotos} from './render-photos.js';
import {debounce} from './util.js';

const RANDOM_PHOTOS_COUNT = 10;
const RERENDER_DELAY = 500;

const filters = document.querySelector('.img-filters');
const filterDefault = document.querySelector('#filter-default');
const filterRandom = document.querySelector('#filter-random');
const filterDiscussed = document.querySelector('#filter-discussed');
const picturesContainer = document.querySelector('.pictures');
const filterButtons = [filterDefault, filterRandom, filterDiscussed];

const removePhotos = () => {
  picturesContainer.querySelectorAll('.picture').forEach((picture) => picture.remove());
};

const getRandomPhotos = (photos) => {
  const shuffledPhotos = photos.slice();

  for (let i = shuffledPhotos.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledPhotos[i], shuffledPhotos[j]] = [shuffledPhotos[j], shuffledPhotos[i]];
  }

  return shuffledPhotos.slice(0, RANDOM_PHOTOS_COUNT);
};

const getDiscussedPhotos = (photos) => photos.slice().sort((photoA, photoB) =>
  photoB.comments.length - photoA.comments.length
);

const renderFilteredPhotos = (photos, filter) => {
  let filteredPhotos = photos;

  if (filter === filterRandom) {
    filteredPhotos = getRandomPhotos(photos);
  }

  if (filter === filterDiscussed) {
    filteredPhotos = getDiscussedPhotos(photos);
  }

  removePhotos();
  renderPhotos(filteredPhotos);
};

const initFilters = (photos) => {
  filters.classList.remove('img-filters--inactive');

  const debouncedRender = debounce(renderFilteredPhotos, RERENDER_DELAY);

  filters.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');

    if (!button || button.classList.contains('img-filters__button--active')) {
      return;
    }

    filterButtons.forEach((filterButton) => {
      filterButton.classList.toggle('img-filters__button--active', filterButton === button);
    });

    debouncedRender(photos, button);
  });
};

export {initFilters};
