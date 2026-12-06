import axios from 'axios';

const API_URL = 'https://pixabay.com/api/';

export async function getImagesByQuery(query, page) {
  const apiKey = import.meta.env.VITE_PIXABAY_API_KEY;
  if (!apiKey) {
    throw new Error('Set VITE_PIXABAY_API_KEY in .env.local');
  }

  const response = await axios.get(API_URL, {
    params: {
      key: apiKey,
      q: query,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: true,
      page,
      per_page: 15,
    },
  });

  return response.data;
}
