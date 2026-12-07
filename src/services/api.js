import axios from 'axios';

const apiOrigin = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '') || '';
const client = axios.create({
  baseURL: apiOrigin + '/api/v1',
  withCredentials: true,
  timeout: 15_000,
  headers: { Accept: 'application/json', 'X-SpaceMatch-Client': 'admin' },
});

export async function sendRequest(config) {
  const response = await client.request(config);
  return response.data;
}

export function apiError(error) {
  const body = error.response?.data;
  const status = error.response?.status;
  return {
    status: status ?? 0,
    message: status === 429
      ? 'Too many attempts. Wait a minute and try again.'
      : body?.error?.message || body?.message ||
        (status ? 'The request failed. Please try again.' : 'The server could not be reached. Please try again.'),
  };
}
