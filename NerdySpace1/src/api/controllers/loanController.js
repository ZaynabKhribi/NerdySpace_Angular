const Loan = require('../models/Loan');
const Book = require('../models/Book');
const Member = require('../models/Member');

// @desc    Get all loans
// @route   GET /api/loans
// @access  Public
exports.getAllLoans = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const filter = {};

    if (status) {
      filter.status = status;
    }

    const skip = (page - 1) * limit;
    const loans = await Loan.find(filter)
      .skip(skip)
      .limit(parseInt(limit))
      .populate('book', 'title isbn')
      .populate('member', 'firstName lastName email')
      .sort({ borrowDate: -1 });

    const total = await Loan.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: loans.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: loans,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single loan
// @route   GET /api/loans/:id
// @access  Public
exports.getLoanById = async (req, res, next) => {
  try {
    const loan = await Loan.findById(req.params.id)
      .populate('book')
      .populate('member');

    if (!loan) {
      return res.status(404).json({
        success: false,
        message: 'Loan not found',
      });
    }

    res.status(200).json({
      success: true,
      data: loan,
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid loan ID format',
      });
    }
    next(error);
  }
};

// @desc    Create loan
// @route   POST /api/loans
// @access  Public
exports.createLoan = async (req, res, next) => {
  try {
    const { book, member, dueDate } = req.body;

    // Validation
    if (!book || !member || !dueDate) {
      return res.status(400).json({
        success: false,
        message: 'Please provide book, member, and due date',
      });
    }

    // Check if book exists
    const bookExists = await Book.findById(book);
    if (!bookExists) {
      return res.status(404).json({
        success: false,
        message: 'Book not found',
      });
    }

    // Check if member exists
    const memberExists = await Member.findById(member);
    if (!memberExists) {
      return res.status(404).json({
        success: false,
        message: 'Member not found',
      });
    }

    // Check available copies
    if (bookExists.availableCopies < 1) {
      return res.status(400).json({
        success: false,
        message: 'No available copies of this book',
      });
    }

    const loan = await Loan.create({
      book,
      member,
      dueDate,
    });

    // Update book available copies
    bookExists.availableCopies -= 1;
    await bookExists.save();

    // Add loan to member's borrowed books
    memberExists.borrowedBooks.push(loan._id);
    await memberExists.save();

    const populatedLoan = await Loan.findById(loan._id)
      .populate('book', 'title isbn')
      .populate('member', 'firstName lastName email');

    res.status(201).json({
      success: true,
      data: populatedLoan,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update loan
// @route   PUT /api/loans/:id
// @access  Public
exports.updateLoan = async (req, res, next) => {
  try {
    const { dueDate, returnDate, status, fine } = req.body;

    const loan = await Loan.findById(req.params.id);

    if (!loan) {
      return res.status(404).json({
        success: false,
        message: 'Loan not found',
      });
    }

    // If returning the book
    if (status === 'returned' && loan.status !== 'returned') {
      const book = await Book.findById(loan.book);
      if (book) {
        book.availableCopies += 1;
        await book.save();
      }
    }

    const updatedLoan = await Loan.findByIdAndUpdate(
      req.params.id,
      { dueDate, returnDate, status, fine },
      { new: true, runValidators: true }
    )
      .populate('book', 'title isbn')
      .populate('member', 'firstName lastName email');

    res.status(200).json({
      success: true,
      data: updatedLoan,
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid loan ID format',
      });
    }
    next(error);
  }
};

// @desc    Delete loan
// @route   DELETE /api/loans/:id
// @access  Public
exports.deleteLoan = async (req, res, next) => {
  try {
    const loan = await Loan.findById(req.params.id);

    if (!loan) {
      return res.status(404).json({
        success: false,
        message: 'Loan not found',
      });
    }

    // Return the book
    const book = await Book.findById(loan.book);
    if (book && loan.status === 'active') {
      book.availableCopies += 1;
      await book.save();
    }

    // Remove from member's borrowed books
    const member = await Member.findById(loan.member);
    if (member) {
      member.borrowedBooks = member.borrowedBooks.filter(
        (id) => id.toString() !== req.params.id
      );
      await member.save();
    }

    await Loan.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Loan deleted successfully',
      data: {},
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid loan ID format',
      });
    }
    next(error);
  }
};
