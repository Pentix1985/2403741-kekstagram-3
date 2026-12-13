import { getPicturesData } from './api.js';
import { createGallery } from './gallery.js';
import { showError } from './messages.js';
import { initFilters } from './filters.js';

getPicturesData()
  .then((data) => {
    createGallery('.pictures', data);
    initFilters('.pictures', data);
  })
  .catch((err) => {
    showError(err.message);
  });


