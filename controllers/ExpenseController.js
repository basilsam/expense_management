const Expense = require('../models/Expense');
const User = require('../models/User');
const Company = require('../models/Company');
const CurrencyService = require('../services/CurrencyService');

async function submitExpense(req, res) {
  try {
    const { userId, companyId, amount, currency, description } = req.body;
    if (!userId || !companyId || !amount || !currency) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const user = await User.findById(userId);
    const company = await Company.findById(companyId);
    if (!user || !company) return res.status(404).json({ message: 'User or company not found' });

    const amountBase = await CurrencyService.convert(amount, currency, company.currency || 'USD');

    const expense = new Expense({ user: userId, company: companyId, amount, currency, amountBase, description });
    await expense.save();

    res.status(201).json({ expense });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function reviewExpense(req, res) {
  try {
    const { expenseId } = req.params;
    const { action, reviewerId, note } = req.body; // action: approve/reject
    const expense = await Expense.findById(expenseId);
    if (!expense) return res.status(404).json({ message: 'Expense not found' });

    if (action === 'approve') expense.status = 'approved';
    else if (action === 'reject') expense.status = 'rejected';
    else return res.status(400).json({ message: 'Invalid action' });

    await expense.save();
    res.json({ expense });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { submitExpense, reviewExpense };
