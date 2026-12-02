import { setImg, closePopupElem, isEscapeKey } from './utils.js';
import { initScaleEditor } from './create-scale-editor.js';
import { isFormValid, resetForm } from './upload-form-validate.js';
import { initEffectsEditor } from './create-effects-editor.js';

function createUploadForm(file) {
  const imgUploadOverlay = document.querySelector('.img-upload__overlay');
  const imgUploadPreview = imgUploadOverlay.querySelector('.img-upload__preview img');
  const imgUploadPreviewCloseBtn = imgUploadOverlay.querySelector('.img-upload__cancel');
  const formAbortController = new AbortController();
  const { signal } = formAbortController;
  const scaleControlValue = imgUploadOverlay.querySelector('.scale__control--value');
  const scaleControlValueSmaller = imgUploadOverlay.querySelector('.scale__control--smaller');
  const scaleControlValueBigger = imgUploadOverlay.querySelector('.scale__control--bigger');
  const submitBtn = imgUploadOverlay.querySelector('.img-upload__submit');
  const uploadForm = document.querySelector('.img-upload__form');
  const hashtags = uploadForm.querySelector('.text__hashtags');
  const description = uploadForm.querySelector('.text__description');

  if (imgUploadPreview.src.startsWith('blob:')) {
    URL.revokeObjectURL(imgUploadPreview.src);
  }

  setImg(imgUploadPreview, URL.createObjectURL(file), 'Предварительный просмотр фотографии');

  const closeUploadForm = () => {
    uploadForm.reset();
    resetForm();
    closePopupElem(imgUploadOverlay, formAbortController);
  };

  const onCloseUploadPreviewBtn = (evt) => {
    evt.preventDefault();
    closeUploadForm();
  };

  const onEscapeKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      closeUploadForm();
    }
  };

  const onSubmitForm = (evt) => {
    evt.preventDefault();

    if (!isFormValid()) {
      return 0;
    }

    closeUploadForm();
  };

  const onUploadFormFieldEscKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      evt.stopPropagation();
    }
  };

  imgUploadPreviewCloseBtn.addEventListener('click', onCloseUploadPreviewBtn, { signal });
  document.addEventListener('keydown', onEscapeKeydown, { signal });
  submitBtn.addEventListener('click', onSubmitForm, { signal });
  hashtags.addEventListener('keydown', onUploadFormFieldEscKeydown, { signal });
  description.addEventListener('keydown', onUploadFormFieldEscKeydown, { signal });

  initScaleEditor(scaleControlValue, scaleControlValueSmaller, scaleControlValueBigger, imgUploadPreview, signal);
  initEffectsEditor(uploadForm, imgUploadPreview, signal);

  imgUploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

export { createUploadForm };
