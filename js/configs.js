const MockConfig = Object.freeze({
  MOCK_DATA_QUANTITY: 25,
  NAMES: [
    'Александр',
    'Анна',
    'Максим',
    'Елена',
    'Дмитрий',
    'Мария',
    'Сергей',
    'Ольга',
    'Андрей',
    'Анастасия',
    'Алексей',
    'Екатерина',
    'Иван',
    'Дарья',
    'Артеc'
  ],
  MIN_SENTENCES_QUANTITY: 1,
  MAX_SENTENCES_QUANTITY: 2,
  MIN_LIKES_QUANTITY: 15,
  MAX_LIKES_QUANTITY: 200,
  MIN_COMMENTS_QUANTITY: 0,
  MAX_COMMENTS_QUANTITY: 30,
  BASE_TEXT: 'Всё отлично! В целом всё неплохо. Но не всё. Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально. Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше. Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше. Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!',
});

const RenderPictureConfig = Object.freeze({
  TEMPLATE_NAME: '#picture',
  TEMPLATE_ROOT: '.picture',
  TEMPLATE_LIKES: '.picture__likes',
  TEMPLATE_COMMENTS: '.picture__comments',
});

const COMMENTS_DISPLAY = 5;

const formDataConfig = Object.freeze({
  HASH_MIN_LENGTH: 1,
  HASH_MAX_COUNT: 5,
  DESCRIPTION_MAX_LENGTH: 140,
  INITIAL_UPLOAD_IMAGE_SCALE: 100,
  MIN_UPLOAD_IMAGE_SCALE: 25,
  MAX_UPLOAD_IMAGE_SCALE: 100,
  UPLOAD_IMAGE_SCALE_STEP: 25,
  EFFECTS: {
    chrome: { filter: 'grayscale', expansion: '', min: 0, max: 1, step: 0.1 },
    sepia: { filter: 'sepia', expansion: '', min: 0, max: 1, step: 0.1 },
    marvin: { filter: 'invert', expansion: '%', min: 0, max: 100, step: 1 },
    phobos: { filter: 'blur', expansion: 'px', min: 0, max: 3, step: 0.1 },
    heat: { filter: 'brightness', expansion: '', min: 1, max: 3, step: 0.1 }
  }
});

const CommentConfig = Object.freeze({
  COMMENT_WIDTH: 35,
  COMMENT_HEIGHT: 35,
});

export {
  MockConfig,
  RenderPictureConfig,
  COMMENTS_DISPLAY,
  CommentConfig,
  formDataConfig
};
