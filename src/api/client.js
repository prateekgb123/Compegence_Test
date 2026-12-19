const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function request(path) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`);
  } catch {
    throw new Error('Network error. Please check your connection and try again.');
  }
  if (!response.ok) {
    throw new Error(`The server responded with status ${response.status}.`);
  }
  return response.json();
}

export const api = {
  getPosts: () => request('/posts'),
  getUsers: () => request('/users'),
  getUser: (id) => request(`/users/${id}`),
  getComments: (postId) => request(`/posts/${postId}/comments`),
};
