const validateBook = (req, res, next) => {
    const { title, author, genre, status, rating } = req.body;
    
    if (!title || typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({ error: 'Title is required and must be a string' });
    }
    
    if (title.length > 150) {
        return res.status(400).json({ error: 'Title must be 150 characters or less' });
    }
    
    if (!author || typeof author !== 'string' || author.trim() === '') {
        return res.status(400).json({ error: 'Author is required and must be a string' });
    }
    
    if (author.length > 100) {
        return res.status(400).json({ error: 'Author must be 100 characters or less' });
    }
    
    const validStatuses = ['Reading', 'Completed', 'Want to Read'];
    if (status && !validStatuses.includes(status)) {
        return res.status(400).json({ error: `Status must be one of: ${validStatuses.join(', ')}` });
    }
    
    if (rating !== undefined) {
        if (typeof rating !== 'number' || rating < 0 || rating > 5) {
            return res.status(400).json({ error: 'Rating must be a number between 0 and 5' });
        }
    }
    
    next();
};

module.exports = { validateBook };
