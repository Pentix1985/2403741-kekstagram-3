import { getPicturesData } from './api.js';
import { createGallery } from './gallery.js';
import { showError } from './messages.js';
import { initFilters } from './filters.js';
import { initUploadForm } from './init-upload-form.js';

initUploadForm();
getPicturesData()
  .then((data) => {
    createGallery('.pictures', data);
    initFilters('.pictures', data);
  })
  .catch((err) => {
    showError(err.message);
  });


