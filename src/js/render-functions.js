import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const loadMoreButton = document.querySelector('.load-more');
const lightbox = GLightbox({ selector: '.gallery-link', loop: true });

export function createGallery(images) {
  gallery.insertAdjacentHTML(
    'beforeend',
    images
      .map(
        image => `
          <li class="gallery-item">
            <a
              class="gallery-link"
              href="${image.largeImageURL}"
              data-description="${image.tags}"
            >
              <img
                src="${image.webformatURL}"
                alt="${image.tags}"
                loading="lazy"
              />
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
  iziToast.error({ message, position: 'topRight' });
}

export function showInfo(message) {
  iziToast.info({ message, position: 'topRight' });
}
