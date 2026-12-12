import { createPhotos } from './data.js';
import { renderThumbnails } from './render-thumbnails.js';
import './form.js';

const photos = createPhotos();

renderThumbnails(photos);
