const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide book title'],
      unique: true,
      trim: true,
      minlength: 2,
    },
    isbn: {
      type: String,
      required: [true, 'Please provide ISBN'],
      unique: true,
      trim: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Author',
      required: [true, 'Please provide author reference'],
    },
    description: {
      type: String,
      maxlength: 2000,
    },
    publishedDate: {
      type: Date,
    },
    pages: {
      type: Number,
      min: 1,
    },
    category: {
      type: String,
      enum: ['Fiction', 'Non-Fiction', 'Science', 'History', 'Technology', 'Other'],
      default: 'Other',
    },
    totalCopies: {
      type: Number,
      required: true,
      default: 1,
      min: 1,
    },
    availableCopies: {
      type: Number,
      required: true,
      default: 1,
      min: 0,
    },
    language: {
      type: String,
      default: 'English',
    },
    coverImage: {
      type: String, // URL or base64
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    dateCreated: {
      type: Date,
      default: Date.now,
    },
    dateUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);
