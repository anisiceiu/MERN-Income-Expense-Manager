const Transaction = require('../models/Transaction');


// Add Transaction (Income / Expense)
exports.addTransaction = async (req, res) => {
  try {
    const { type, amount, category, description, date } = req.body;

    const transaction = await Transaction.create({
      user: req.user, // from auth middleware
      type,
      amount,
      category,
      description,
      date
    });

    res.status(201).json(transaction);

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// Get All Transactions (with filters)
exports.getTransactions = async (req, res) => {
  try {
    const { type, startDate, endDate } = req.query;

    let filter = { user: req.user };

    if (type) filter.type = type;

    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const transactions = await Transaction.find(filter)
      .sort({ date: -1 });

    res.json(transactions);

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// Delete Transaction
exports.deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      user: req.user
    });

    if (!transaction) {
      return res.status(404).json({ msg: 'Not found' });
    }

    res.json({ msg: 'Deleted successfully' });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// Update Transaction
exports.updateTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, user: req.user },
      req.body,
      { new: true }
    );

    if (!transaction) {
      return res.status(404).json({ msg: 'Not found' });
    }

    res.json(transaction);

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


exports.getSummary = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user });

    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
      if (t.type === 'income') income += t.amount;
      else expense += t.amount;
    });

    res.json({
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};