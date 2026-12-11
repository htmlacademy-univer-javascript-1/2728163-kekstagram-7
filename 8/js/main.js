import { createPhotos } from './data.js';
import { renderThumbnails } from './render-thumbnails.js';

const photos = createPhotos();

renderThumbnails(photos);
