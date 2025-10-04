const express = require('express');
const router = express.Router();
const ExpenseController = require('../controllers/ExpenseController');

router.post('/submit', ExpenseController.submitExpense);
router.post('/:expenseId/review', ExpenseController.reviewExpense);

module.exports = router;
