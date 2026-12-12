const DEFAULT_PREVIEW_SRC = 'img/upload-default-image.jpg';
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

const uploadInput = document.querySelector('.img-upload__input');
const previewImage = document.querySelector('.img-upload__preview img');

const showPreview = (file) => {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return;
  }

  const reader = new FileReader();

  reader.addEventListener('load', () => {
    previewImage.src = reader.result;
  });

  reader.readAsDataURL(file);
};

const resetPreview = () => {
  previewImage.src = DEFAULT_PREVIEW_SRC;
};

const onUploadChange = () => {
  const [file] = uploadInput.files;

  if (file) {
    showPreview(file);
  }
};

uploadInput.addEventListener('change', onUploadChange);

export { resetPreview };
