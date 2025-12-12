import { STORAGE } from '@/constants/storage';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const baseURL = 'https://localhost:7126';

export const api = axios.create({
  baseURL,
  timeout: 15000,
});

// Interceptor para adjuntar token
api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync(STORAGE.TOKEN);
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
