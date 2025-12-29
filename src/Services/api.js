const API_BASE_URL = 'https://fakestoreapi.com';
import api from './axios';
export const fetchProducts = async() => {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        if (!response.ok) throw new Error('Məhsullar yüklənə bilmədi');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('API Xətası:', error);
        throw error;
    }
};

export const fetchCategories = async() => {
    try {
        const response = await fetch(`${API_BASE_URL}/products/categories`);
        if (!response.ok) throw new Error('Kateqoriyalar yüklənə bilmədi');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('API Xətası:', error);
        throw error;
    }
};

export const fetchProductsByCategory = async(category) => {
    try {
        const response = await fetch(`${API_BASE_URL}/products/category/${category}`);
        if (!response.ok) throw new Error('Məhsullar yüklənə bilmədi');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('API Xətası:', error);
        throw error;
    }
};

export const fetchProductById = async(id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        if (!response.ok) throw new Error('Məhsul tapılmadı');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('API Xətası:', error);
        throw error;
    }
};



export const login = async(email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    return data;
};

export const register = async(email, password, firstName, lastName) => {
    const { data } = await api.post('/auth/register', {
        email,
        password,
        firstName,
        lastName
    });
    return data;
};

export const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
};

export const getStoredUser = () => {
    const u = localStorage.getItem('user');
    try {
        return u ? JSON.parse(u) : null;
    } catch {
        return null;
    }
};

export const getMe = async() => {
    try {
        const { data } = await api.get('/auth/me');
        return data;
    } catch (error) {
        console.error('getMe xətası:', error);
        throw error;
    }
};