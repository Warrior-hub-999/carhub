const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');

const routes = require('./routes');
const { notFound, errorHandler } = require('./middlewares/error.middleware');

const app = express();

app.use(helmet());
app.use(cors({ origin: ['http://127.0.0.1:5500', 'http://localhost:5500', process.env.CLIENT_URL], credentials: true }));
app.use(express.json({ limit: '10kb' }));

// Manual mongo sanitize (express-mongo-sanitize incompatible with Express v5)
app.use((req, res, next) => {
  const sanitize = (obj) => {
    if (!obj || typeof obj !== 'object') return;
    for (const key of Object.keys(obj)) {
      if (key.startsWith('$') || key.includes('.')) {
        delete obj[key];
      } else if (typeof obj[key] === 'object') {
        sanitize(obj[key]);
      }
    }
  };
  sanitize(req.body);
  next();
});

if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));

// rate limit disabled for Express v5 compatibility - add back when downgrading to Express v4
// app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

app.get('/health', (req, res) => res.json({ status: 'ok', project: 'CarHub' }));

app.use('/api/v1', routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
