import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/authSlice';

const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// ETAPE 2 : Intercepteur execute automatiquement avant chaque requete HTTP
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token || localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config; // Indispensable : retourne la configuration modifiee a Axios
});


api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      store.dispatch(logout());
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

export default api;