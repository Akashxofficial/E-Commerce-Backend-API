require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const xss = require('xss-clean');
const connectDB = require('./src/config/db');

const authRoutes = require('./src/routes/auth');
const productRoutes = require('./src/routes/Products');
const { errorHandler } = require('./src/middleware/errorHandler');


const app = express();
const swaggerUi = require('swagger-ui-express');
const fs = require('fs');
const yaml = require('js-yaml');
const swaggerDoc = yaml.load(fs.readFileSync('./openapi.yaml', 'utf8'));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));

const orderRoutes = require('./src/routes/orders');
app.use('/api/orders', orderRoutes);

// Connect DB
connectDB();


// Middleware
app.use(helmet());
app.use(express.json());
app.use(xss());
app.use(morgan('dev'));
app.use(cors({ origin: '*' }));


// Rate limiting
const limiter = rateLimit({
windowMs: process.env.RATE_LIMIT_WINDOW_MS
? parseInt(process.env.RATE_LIMIT_WINDOW_MS)
: 15 * 60 * 1000,
max: process.env.RATE_LIMIT_MAX ? parseInt(process.env.RATE_LIMIT_MAX) : 100,
standardHeaders: true,
legacyHeaders: false,
});
app.use(limiter);


// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);


app.get('/', (req, res) => res.send('E-commerce backend is running'));


// Error handler
app.use(errorHandler);
if (process.env.NODE_ENV !== 'test') {

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

}
module.exports = app;