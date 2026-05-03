const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide category name'],
      unique: true,
      trim: true,
      minlength: 2,
    },
    description: {
      type: String,
      maxlength: 500,
    },
    color: {
      type: String,
      default: '#7b2d42',
      match: [/^#([0-9A-Fa-f]{3}){1,2}$/, 'Please provide a valid hex color'],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Category', categorySchema);
