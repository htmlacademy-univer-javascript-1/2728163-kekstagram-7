const getRandomInteger = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const getRandomArrayElement = (elements) => elements[getRandomInteger(0, elements.length - 1)];

const createIdGenerator = () => {
  let lastGeneratedId = 0;

  return () => {
    lastGeneratedId += 1;
    return lastGeneratedId;
  };
};

const DESCRIPTIONS = [
  'Летний закат на берегу моря',
  'Мой кот снова уснул в коробке',
  'Прогулка по осеннему лесу',
  'Завтрак в любимом кафе',
  'Вид с горной вершины',
  'Встреча с друзьями в парке',
  'Утренний кофе и свежая газета',
  'Дорога в никуда',
  'Пейзаж за окном поезда',
  'Ночной город в огнях',
  'Маленькая улочка старого города',
  'Пикник на природе',
  'Цветы на подоконнике',
  'Дождь за окном',
  'Снежные вершины',
  'Отражение в луже',
  'Закат над полем',
  'Новый рецепт пасты',
  'Книга и чашка чая',
  'Велопрогулка по набережной',
  'Настольная игра с семьёй',
  'Первый снег',
  'Вид из окна офиса',
  'Очередной закат',
  'Мой новый фотоаппарат',
];

const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!',
];

const NAMES = [
  'Артём',
  'Анна',
  'Иван',
  'Мария',
  'Сергей',
  'Ольга',
  'Дмитрий',
  'Екатерина',
  'Алексей',
  'Наталья',
  'Михаил',
  'Ирина',
];

const PHOTOS_COUNT = 25;
const LIKES_MIN = 15;
const LIKES_MAX = 200;
const COMMENTS_MIN = 0;
const COMMENTS_MAX = 30;
const AVATARS_MIN = 1;
const AVATARS_MAX = 6;
const MESSAGES_PER_COMMENT_MAX = 2;

const createComment = (generateCommentId) => {
  const sentencesCount = getRandomInteger(1, MESSAGES_PER_COMMENT_MAX);
  const usedIndexes = [];
  const messageParts = [];

  while (messageParts.length < sentencesCount) {
    const index = getRandomInteger(0, MESSAGES.length - 1);

    if (!usedIndexes.includes(index)) {
      usedIndexes.push(index);
      messageParts.push(MESSAGES[index]);
    }
  }

  return {
    id: generateCommentId(),
    avatar: `img/avatar-${getRandomInteger(AVATARS_MIN, AVATARS_MAX)}.svg`,
    message: messageParts.join(' '),
    name: getRandomArrayElement(NAMES),
  };
};

const createComments = () => {
  const commentsCount = getRandomInteger(COMMENTS_MIN, COMMENTS_MAX);
  const generateCommentId = createIdGenerator();
  const comments = [];

  for (let i = 0; i < commentsCount; i += 1) {
    comments.push(createComment(generateCommentId));
  }

  return comments;
};

const createPhotos = () => {
  const generatedPhotos = [];

  for (let i = 1; i <= PHOTOS_COUNT; i += 1) {
    generatedPhotos.push({
      id: i,
      url: `photos/${i}.jpg`,
      description: getRandomArrayElement(DESCRIPTIONS),
      likes: getRandomInteger(LIKES_MIN, LIKES_MAX),
      comments: createComments(),
    });
  }

  return generatedPhotos;
};

createPhotos();
