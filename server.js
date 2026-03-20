const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// REQUEST LOGGER - har request yahan print hogi
app.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.url}`);
  console.log('Body:', req.body);
  next();
});

app.use('/api/auth',     require('./src/routes/auth.routes'));
app.use('/api/bills',    require('./src/routes/bill.routes'));
app.use('/api/products', require('./src/routes/product.routes'));
app.use('/api/reports',  require('./src/routes/report.routes'));

app.get('/', (req, res) => res.json({ status: '✅ BillingApp API Running' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => 
  console.log(`🚀 Server running on port ${PORT}`)
);