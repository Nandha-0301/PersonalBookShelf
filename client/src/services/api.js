import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/books';

export const getBooks = async (filters = {}) => {
    try {
        const { data } = await axios.get(API_URL, { params: filters });
        return data;
    } catch (error) {
        console.error("Error fetching books:", error);
        throw error;
    }
};

export const createBook = async (bookData) => {
    try {
        const { data } = await axios.post(API_URL, bookData);
        return data;
    } catch (error) {
        console.error("Error creating book:", error);
        throw error;
    }
};

export const updateBook = async (id, bookData) => {
    try {
        const { data } = await axios.put(`${API_URL}/${id}`, bookData);
        return data;
    } catch (error) {
        console.error("Error updating book:", error);
        throw error;
    }
};

export const deleteBook = async (id) => {
    try {
        await axios.delete(`${API_URL}/${id}`);
    } catch (error) {
        console.error("Error deleting book:", error);
        throw error;
    }
};
