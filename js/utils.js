// Функция генерирует и возвращает случайное число из диапозона, которые указываются в параметрах
const generateRandomNumber = (min, max) => Number((min + Math.random() * (max - min)).toFixed(0));

// Функция создает шаблон узла
const getTemplate = (templateName, templateRoot, isDeepClone = true) => document.querySelector(templateName)
  .content
  .querySelector(templateRoot)
  .cloneNode(isDeepClone);

// Фуекция проверяет была ли нажата клавиша Esc
const isEscapeKey = (evt) => evt?.key === 'Escape';

const setImg = (imgElem, imgUrl, imgAlt = 'Тут должно быть описание изображения') => {
  imgElem.src = imgUrl;
  imgElem.alt = imgAlt;
};

// Функция закрывает условный попап и удаляет его слушатели событий
const closePopupElem = (elem, formAbortController) => {
  if (formAbortController) {
    formAbortController.abort();
    formAbortController = null;
  }

  elem.classList.add('hidden');
  document.body.classList.remove('modal-open');
};

export {
  generateRandomNumber,
  getTemplate,
  isEscapeKey,
  setImg,
  closePopupElem
};
