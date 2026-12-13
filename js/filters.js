import { createGallery } from './gallery.js';
import { generateRandomNumber, debounce } from './utils.js';
import { filters } from './configs.js';

function initFilters(pictureContainer, data) {
  const filtersWrapper = document.querySelector('.img-filters');

  filtersWrapper.classList.remove('img-filters--inactive');

  const setActiveClass = (elem) => {
    filtersWrapper.querySelector('.img-filters__button--active').classList.remove('img-filters__button--active');
    elem.classList.add('img-filters__button--active');
  };

  const setDefaultData = (pictures) => {
    createGallery(pictureContainer, pictures);
  };

  const setRandomData = (pictures) => {
    const uniqNums = new Set();
    const count = Math.min(filters.MAX_RANDOM_IMG, pictures.length);

    while(uniqNums.size < count) {
      uniqNums.add(generateRandomNumber(0, pictures.length - 1));
    }

    const randomPictures = [...uniqNums].map((uniqNum) => pictures[uniqNum]);

    createGallery(pictureContainer, randomPictures);
  };

  const setDiscussionData = (pictures) => {
    const sortedPictures = [...pictures];
    sortedPictures.sort((picture1, picture2) => picture2?.comments?.length - picture1?.comments?.length);
    createGallery(pictureContainer, sortedPictures);
  };

  const debounceDataRender = debounce((button) => {
    if (button.id === 'filter-random') {
      setRandomData(data);
      return;
    }

    if (button.id === 'filter-discussed') {
      setDiscussionData(data);
      return;
    }

    setDefaultData(data);
  }, filters.DELAY);

  filtersWrapper.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');

    if (!button || button.classList.contains('img-filters__button--active')) {
      return;
    }

    setActiveClass(button);
    debounceDataRender(button);
  });
}

export { initFilters };
