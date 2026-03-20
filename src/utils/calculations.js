// tumhara calculations.py ka exact conversion

const calculateDiscountedTotal = (price, qty, discount) => {
  const total = price * qty;
  const discountedTotal = total - (total * discount / 100);
  return Math.round(discountedTotal * 100) / 100;
};

const calculateBillTotals = (items, extraDiscountPercent = 0) => {
  let subtotal = 0;
  let itemTotal = 0;

  for (const item of items) {
    subtotal += item.price * item.qty;
    itemTotal += item.final;
  }

  const itemDiscount = subtotal - itemTotal;

  let extraDiscountAmount = 0;
  if (extraDiscountPercent > 0) {
    extraDiscountAmount = itemTotal * extraDiscountPercent / 100;
  }

  const finalAmount = itemTotal - extraDiscountAmount;

  // 🔥 tumhara math.ceil same rakha
  const grandTotal = Math.ceil(finalAmount);

  return {
    subtotal:              Math.round(subtotal * 100) / 100,
    item_discount:         Math.round(itemDiscount * 100) / 100,
    extra_discount_percent: extraDiscountPercent,
    extra_discount_amount: Math.round(extraDiscountAmount * 100) / 100,
    grand_total:           grandTotal   // always integer
  };
};

module.exports = { calculateDiscountedTotal, calculateBillTotals };