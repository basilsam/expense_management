const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const connectDB = require('./config/db');
const expensesRoutes = require('./routes/expenses');

const app = express();

app.use(express.json());

connectDB();

app.get('/', (req, res) => res.json({ ok: true, message: 'Expense manager API' }));

app.use('/api/expenses', expensesRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;
