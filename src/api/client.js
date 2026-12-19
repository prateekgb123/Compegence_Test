import axios from 'axios';

const http = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 15000,
});

async function request(path) {
  try {
    const { data } = await http.get(path);
    return data;
  } catch (error) {
    if (error.response) {
      throw new Error(`The server responded with status ${error.response.status}.`);
    }
    if (error.code === 'ECONNABORTED') {
      throw new Error('The request took too long. Please try again.');
    }
    throw new Error('Network error. Please check your connection and try again.');
  }
}

export const api = {
  getPosts: () => request('/posts'),
  getUsers: () => request('/users'),
  getUser: (id) => request(`/users/${id}`),
  getComments: (postId) => request(`/posts/${postId}/comments`),
};
