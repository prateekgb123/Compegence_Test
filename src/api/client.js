import axios from 'axios';

const http = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
});

export const getPosts = () => http.get('/posts');
export const getUsers = () => http.get('/users');
export const getUser = (id) => http.get(`/users/${id}`);
export const getComments = (postId) => http.get(`/posts/${postId}/comments`);
