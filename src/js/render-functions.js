const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const loadMoreButton = document.querySelector('.load-more');
const lightbox = window.GLightbox({ selector: '.gallery-link' });

export function createGallery(images) {
  gallery.insertAdjacentHTML(
    'beforeend',
    images
      .map(
        image => `
          <li class="gallery-item">
            <a class="gallery-link" href="${image.largeImageURL}">
              <img src="${image.webformatURL}" alt="${image.tags}" loading="lazy" />
            </a>
            <ul class="image-meta">
              <li><b>Likes</b>${image.likes}</li>
              <li><b>Views</b>${image.views}</li>
              <li><b>Comments</b>${image.comments}</li>
              <li><b>Downloads</b>${image.downloads}</li>
            </ul>
          </li>
        `
      )
      .join('')
  );
  lightbox.reload();
}

export function clearGallery() {
  gallery.innerHTML = '';
}

export function showLoader() {
  loader.classList.remove('is-hidden');
}

export function hideLoader() {
  loader.classList.add('is-hidden');
}

export function showLoadMoreButton() {
  loadMoreButton.classList.remove('is-hidden');
}

export function hideLoadMoreButton() {
  loadMoreButton.classList.add('is-hidden');
}

export function showError(message) {
  window.iziToast.error({ message, position: 'topRight' });
}

export function showInfo(message) {
  window.iziToast.info({ message, position: 'topRight' });
}
