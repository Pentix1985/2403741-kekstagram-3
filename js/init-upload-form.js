import { isFileImg } from './utils.js';
import { createUploadForm } from './create-upload-form.js';

function initUploadForm() {
  const imgUploadBtn = document.querySelector('.img-upload__input');

  const onClickUploadImg = (evt) => {
    const uploadFile = evt.target.files[0];

    if (!uploadFile || !isFileImg(uploadFile)) {
      return;
    }

    createUploadForm(uploadFile);
  };

  imgUploadBtn.addEventListener('change', onClickUploadImg);
}

export { initUploadForm };
