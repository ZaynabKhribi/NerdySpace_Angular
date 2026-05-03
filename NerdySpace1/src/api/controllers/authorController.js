const Author = require('../models/Author');

// @desc    Get all authors
// @route   GET /api/authors
// @access  Public
exports.getAllAuthors = async (req, res, next) => {
  try {
    const authors = await Author.find().sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: authors.length,
      data: authors,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single author
// @route   GET /api/authors/:id
// @access  Public
exports.getAuthorById = async (req, res, next) => {
  try {
    const author = await Author.findById(req.params.id);

    if (!author) {
      return res.status(404).json({
        success: false,
        message: 'Author not found',
      });
    }

    res.status(200).json({
      success: true,
      data: author,
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid author ID format',
      });
    }
    next(error);
  }
};

// @desc    Create author
// @route   POST /api/authors
// @access  Public
exports.createAuthor = async (req, res, next) => {
  try {
    const { name, email, biography } = req.body;

    // Validation
    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Please provide author name',
      });
    }

    // Check if author already exists
    const existingAuthor = await Author.findOne({ name });
    if (existingAuthor) {
      return res.status(400).json({
        success: false,
        message: 'Author with this name already exists',
      });
    }

    const author = await Author.create({
      name,
      email,
      biography,
    });

    res.status(201).json({
      success: true,
      data: author,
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

// @desc    Update author
// @route   PUT /api/authors/:id
// @access  Public
exports.updateAuthor = async (req, res, next) => {
  try {
    const { name, email, biography } = req.body;

    const author = await Author.findByIdAndUpdate(
      req.params.id,
      { name, email, biography, dateUpdated: Date.now() },
      { new: true, runValidators: true }
    );

    if (!author) {
      return res.status(404).json({
        success: false,
        message: 'Author not found',
      });
    }

    res.status(200).json({
      success: true,
      data: author,
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid author ID format',
      });
    }
    next(error);
  }
};

// @desc    Delete author
// @route   DELETE /api/authors/:id
// @access  Public
exports.deleteAuthor = async (req, res, next) => {
  try {
    const author = await Author.findByIdAndDelete(req.params.id);

    if (!author) {
      return res.status(404).json({
        success: false,
        message: 'Author not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Author deleted successfully',
      data: {},
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid author ID format',
      });
    }
    next(error);
  }
};
