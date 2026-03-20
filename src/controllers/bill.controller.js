const Bill = require('../models/bill.model');
const { calculateBillTotals } = require('../utils/calculations');

// tumhara get_next_bill_number()
const getNextBillNumber = async () => {
  const lastBill = await Bill.findOne().sort({ bill_no: -1 });
  return lastBill ? lastBill.bill_no + 1 : 1001;
};

// tumhara save_bill()
exports.createBill = async (req, res) => {
  try {
    const { items, totals, cashier, customer_info, extra_discount_percent } = req.body;

    // Totals calculate karo (same logic as calculations.py)
    const calculatedTotals = calculateBillTotals(items, extra_discount_percent || 0);

    const bill_no = await getNextBillNumber();

    const bill = await Bill.create({
      bill_no,
      items,
      ...calculatedTotals,

      // GST fields
      gst_enabled: totals?.gst_enabled || false,
      gst_amt:     totals?.gst_amt || 0,
      cgst:        totals?.cgst || 0,
      sgst:        totals?.sgst || 0,

      cashier:        cashier || req.user.name,
      customer_name:  customer_info?.name || '',
      customer_phone: customer_info?.phone || '',
    });

    res.status(201).json({ bill_no: bill.bill_no, bill });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// tumhara get_all_bills()
exports.getHistory = async (req, res) => {
  try {
    const bills = await Bill.find().sort({ created_at: -1 });
    res.json(bills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getBillById = async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id);
    res.json(bill);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};