const express = require('express');
const router = express.Router();

const auth = require('../middleware/authMiddleware');

const {
  addTransaction,
  getTransactions,
  deleteTransaction,
  updateTransaction,
  getSummary
} = require('../controllers/transactionController');

router.use(auth);

router.post('/', addTransaction);
router.get('/', getTransactions);
router.get('/summary', getSummary);

router.put('/:id', updateTransaction);
router.delete('/:id', deleteTransaction);

module.exports = router;