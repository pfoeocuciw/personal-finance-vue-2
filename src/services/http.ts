import axios, { AxiosHeaders, type InternalAxiosRequestConfig } from 'axios';

export const http = axios.create({
  baseURL: '/api',
  timeout: 1500,
});

http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const headers = new AxiosHeaders(config.headers);
  headers.set('Content-Type', 'application/json');
  config.headers = headers;
  return config;
});
