const prisma = require('../prisma/client');

const getBooks = async (req, res) => {
    try {
        const { status, genre, search } = req.query;
        let query = {
            where: {}
        };
        
        if (status) {
            query.where.status = status;
        }
        
        if (genre) {
            query.where.genre = genre;
        }
        
        if (search) {
            query.where.OR = [
                { title: { contains: search, mode: 'insensitive' } },
                { author: { contains: search, mode: 'insensitive' } }
            ];
        }
        
        const books = await prisma.book.findMany(query);
        res.status(200).json(books);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch books' });
    }
};

const getBookById = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await prisma.book.findUnique({
            where: { id: parseInt(id) }
        });
        if (!book) return res.status(404).json({ error: 'Book not found' });
        res.status(200).json(book);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch book' });
    }
};

const createBook = async (req, res) => {
    try {
        const { title, author, genre, status, rating } = req.body;
        const book = await prisma.book.create({
            data: { title, author, genre, status, rating }
        });
        res.status(201).json(book);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create book' });
    }
};

const updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, author, genre, status, rating } = req.body;
        const book = await prisma.book.update({
            where: { id: parseInt(id) },
            data: { title, author, genre, status, rating }
        });
        res.status(200).json(book);
    } catch (error) {
        console.error(error);
        if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.status(500).json({ error: 'Failed to update book' });
    }
};

const deleteBook = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.book.delete({
            where: { id: parseInt(id) }
        });
        res.status(204).send();
    } catch (error) {
        console.error(error);
        if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.status(500).json({ error: 'Failed to delete book' });
    }
};

module.exports = {
    getBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};
