const Book = require('../models/Book');
const Author = require('../models/Author');

// @desc    Get all books
// @route   GET /api/books
// @access  Public
exports.getAllBooks = async (req, res, next) => {
  try {
    const { category, search, page = 1, limit = 10 } = req.query;
    const filter = {};

    if (category) {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { isbn: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (page - 1) * limit;
    const books = await Book.find(filter)
      .populate('author', 'name email')
      .populate('category', 'name color description')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ dateCreated: -1 });

    const total = await Book.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: books.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: books,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single book
// @route   GET /api/books/:id
// @access  Public
exports.getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id).populate('author').populate('category', 'name color description');

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found',
      });
    }

    res.status(200).json({
      success: true,
      data: book,
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid book ID format',
      });
    }
    next(error);
  }
};

// @desc    Create book
// @route   POST /api/books
// @access  Public
exports.createBook = async (req, res, next) => {
  try {
    const {
      title,
      isbn,
      author,
      description,
      publishedDate,
      pages,
      category,
      totalCopies,
      language,
      coverImage,
    } = req.body;

    // Validation
    if (!title || !isbn || !author) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, ISBN, and author',
      });
    }

    // Check if author exists
    const authorExists = await Author.findById(author);
    if (!authorExists) {
      return res.status(404).json({
        success: false,
        message: 'Author not found',
      });
    }

    // Check if book already exists
    const existingBook = await Book.findOne({ $or: [{ title }, { isbn }] });
    if (existingBook) {
      return res.status(400).json({
        success: false,
        message: 'Book with this title or ISBN already exists',
      });
    }

    const book = await Book.create({
      title,
      isbn,
      author,
      description,
      publishedDate,
      pages,
      category,
      totalCopies: totalCopies || 1,
      availableCopies: totalCopies || 1,
      language,
      coverImage,
    });

    const populatedBook = await book.populate('author', 'name email');
    await populatedBook.populate('category', 'name color description');

    res.status(201).json({
      success: true,
      data: populatedBook,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Duplicate field value entered',
      });
    }
    next(error);
  }
};

// @desc    Update book
// @route   PUT /api/books/:id
// @access  Public
exports.updateBook = async (req, res, next) => {
  try {
    const {
      title,
      isbn,
      author,
      description,
      publishedDate,
      pages,
      category,
      totalCopies,
      availableCopies,
      language,
      coverImage,
      rating,
    } = req.body;

    // Check if author exists (if provided)
    if (author) {
      const authorExists = await Author.findById(author);
      if (!authorExists) {
        return res.status(404).json({
          success: false,
          message: 'Author not found',
        });
      }
    }

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      {
        title,
        isbn,
        author,
        description,
        publishedDate,
        pages,
        category,
        totalCopies,
        availableCopies,
        language,
        coverImage,
        rating,
        dateUpdated: Date.now(),
      },
      { new: true, runValidators: true }
    ).populate('author', 'name email').populate('category', 'name color description');

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found',
      });
    }

    res.status(200).json({
      success: true,
      data: book,
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid ID format',
      });
    }
    next(error);
  }
};

// @desc    Delete book
// @route   DELETE /api/books/:id
// @access  Public
exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Book deleted successfully',
      data: {},
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid book ID format',
      });
    }
    next(error);
  }
};
