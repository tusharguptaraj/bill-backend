const Bill = require('../models/bill.model');

// tumhara _sum_bills()
const sumBills = (bills) => {
  let total = 0;
  for (const bill of bills) {
    total += parseFloat(bill.grand_total || 0);
  }
  return { total: Math.round(total), count: bills.length };
};

// tumhara get_today_summary()
exports.getToday = async (req, res) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date();

    const bills = await Bill.find({ created_at: { $gte: start, $lte: end } });
    res.json(sumBills(bills));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// tumhara get_week_summary()
exports.getWeek = async (req, res) => {
  try {
    const start = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const end = new Date();

    const bills = await Bill.find({ created_at: { $gte: start, $lte: end } });
    res.json(sumBills(bills));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// tumhara get_month_summary()
exports.getMonth = async (req, res) => {
  try {
    const start = new Date();
    start.setDate(1);
    start.setHours(0, 0, 0, 0);
    const end = new Date();

    const bills = await Bill.find({ created_at: { $gte: start, $lte: end } });
    res.json(sumBills(bills));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};