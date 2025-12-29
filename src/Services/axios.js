import axios from 'axios';

const api = axios.create({
    baseURL: 'https://guest-api.garakhanov.az/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    console.log('Request:', config.method.toUpperCase(), config.url, config.data);
    return config;
});

api.interceptors.response.use(
    (response) => {
        console.log('Response:', response.status, response.data);
        return response;
    },
    async(error) => {
        console.error('Error:', error.response?.status, error.response?.data);
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                const refreshToken = localStorage.getItem('refreshToken');
                if (refreshToken) {
                    console.log('Refreshing token...');
                    const { data } = await axios.post(
                        'https://guest-api.garakhanov.az/api/auth/refresh', { refreshToken }
                    );
                    localStorage.setItem('accessToken', data.accessToken);
                    api.defaults.headers.Authorization = `Bearer ${data.accessToken}`;
                    originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
                    console.log('Token refreshed');
                    return api(originalRequest);
                }
            } catch (refreshError) {
                console.error('Refresh failed:', refreshError);
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');
                localStorage.removeItem('user');
                window.location.reload();
            }
        }

        return Promise.reject(error);
    }
);

export default api;