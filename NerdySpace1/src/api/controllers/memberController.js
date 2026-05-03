const Member = require('../models/Member');

// @desc    Get all members
// @route   GET /api/members
// @access  Public
exports.getAllMembers = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const filter = {};

    if (status) {
      filter.status = status;
    }

    const skip = (page - 1) * limit;
    const members = await Member.find(filter)
      .skip(skip)
      .limit(parseInt(limit))
      .populate('borrowedBooks')
      .sort({ membershipDate: -1 });

    const total = await Member.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: members.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: members,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single member
// @route   GET /api/members/:id
// @access  Public
exports.getMemberById = async (req, res, next) => {
  try {
    const member = await Member.findById(req.params.id).populate('borrowedBooks');

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found',
      });
    }

    res.status(200).json({
      success: true,
      data: member,
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid member ID format',
      });
    }
    next(error);
  }
};

// @desc    Create member
// @route   POST /api/members
// @access  Public
exports.createMember = async (req, res, next) => {
  try {
    const { firstName, lastName, email, phone, address, city } = req.body;

    // Validation
    if (!firstName || !lastName || !email) {
      return res.status(400).json({
        success: false,
        message: 'Please provide first name, last name, and email',
      });
    }

    // Check if member already exists
    const existingMember = await Member.findOne({ email });
    if (existingMember) {
      return res.status(400).json({
        success: false,
        message: 'Member with this email already exists',
      });
    }

    const member = await Member.create({
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
    });

    res.status(201).json({
      success: true,
      data: member,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists',
      });
    }
    next(error);
  }
};

// @desc    Update member
// @route   PUT /api/members/:id
// @access  Public
exports.updateMember = async (req, res, next) => {
  try {
    const { firstName, lastName, email, phone, address, city, status } = req.body;

    const member = await Member.findByIdAndUpdate(
      req.params.id,
      { firstName, lastName, email, phone, address, city, status },
      { new: true, runValidators: true }
    ).populate('borrowedBooks');

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found',
      });
    }

    res.status(200).json({
      success: true,
      data: member,
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid member ID format',
      });
    }
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists',
      });
    }
    next(error);
  }
};

// @desc    Delete member
// @route   DELETE /api/members/:id
// @access  Public
exports.deleteMember = async (req, res, next) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Member deleted successfully',
      data: {},
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid member ID format',
      });
    }
    next(error);
  }
};
