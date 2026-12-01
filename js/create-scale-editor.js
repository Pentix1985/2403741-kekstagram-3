import { formDataConfig } from './configs.js';

function initScaleEditor(scaleValueElement, scaleSmallerElement, scaleBigger, imgUploadPreview) {
  const { INITIAL_UPLOAD_IMAGE_SCALE, UPLOAD_IMAGE_SCALE_STEP } = formDataConfig;
  let currentUploadImageScale = INITIAL_UPLOAD_IMAGE_SCALE;

  const setScale = (nextScale) => {
    currentUploadImageScale = nextScale;
    scaleValueElement.value = `${currentUploadImageScale * 100}%`;
    imgUploadPreview.style.transform = `scale(${nextScale})`;
  };

  const onScaleSmallerClicked = () => {
    const nextScale = currentUploadImageScale - UPLOAD_IMAGE_SCALE_STEP / 100;

    if (nextScale <= 0) {
      return;
    }

    setScale(nextScale);
  };

  const onScaleBiggerClicked = () => {
    const nextScale = currentUploadImageScale + UPLOAD_IMAGE_SCALE_STEP / 100;

    if (nextScale > 1) {
      return;
    }

    setScale(nextScale);
  };

  scaleSmallerElement.addEventListener('click', onScaleSmallerClicked);
  scaleBigger.addEventListener('click', onScaleBiggerClicked);
}

export { initScaleEditor };
