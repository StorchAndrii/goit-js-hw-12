import { getImagesByQuery } from './js/pixabay-api.js';
import {
  clearGallery,
  createGallery,
  hideLoadMoreButton,
  hideLoader,
  showError,
  showInfo,
  showLoadMoreButton,
  showLoader,
} from './js/render-functions.js';

const form = document.querySelector('.search-form');
const loadMoreButton = document.querySelector('.load-more');
const gallery = document.querySelector('.gallery');
const PER_PAGE = 15;

let currentQuery = '';
let currentPage = 1;
let totalHits = 0;

form.addEventListener('submit', async event => {
  event.preventDefault();
  const query = new FormData(form).get('query').trim();
  if (!query) return;

  currentQuery = query;
  currentPage = 1;
  totalHits = 0;
  clearGallery();
  hideLoadMoreButton();
  await loadImages(false);
  form.reset();
});

loadMoreButton.addEventListener('click', async () => {
  currentPage += 1;
  await loadImages(true);
});

async function loadImages(append) {
  showLoader();
  hideLoadMoreButton();

  try {
    const data = await getImagesByQuery(currentQuery, currentPage);
    totalHits = data.totalHits;

    if (data.hits.length === 0 && !append) {
      showInfo(
        'Sorry, there are no images matching your search query. Please try again!'
      );
      return;
    }

    createGallery(data.hits);
    if (currentPage * PER_PAGE < totalHits) {
      showLoadMoreButton();
    } else if (append) {
      showInfo("We're sorry, but you've reached the end of search results.");
    }

    if (append) {
      const firstNewCard =
        gallery.children[gallery.children.length - data.hits.length];
      const cardHeight = firstNewCard?.getBoundingClientRect().height ?? 0;
      window.scrollBy({ top: cardHeight * 2, behavior: 'smooth' });
    }
  } catch (error) {
    currentPage = Math.max(1, currentPage - Number(append));
    showError(
      error.response?.data?.message || error.message || 'Something went wrong.'
    );
  } finally {
    hideLoader();
  }
}
