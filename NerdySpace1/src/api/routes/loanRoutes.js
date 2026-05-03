const express = require('express');
const router = express.Router();
const {
  getAllLoans,
  getLoanById,
  createLoan,
  updateLoan,
  deleteLoan,
} = require('../controllers/loanController');

// Routes
router.get('/', getAllLoans);
router.post('/', createLoan);
router.get('/:id', getLoanById);
router.put('/:id', updateLoan);
router.delete('/:id', deleteLoan);

module.exports = router;
