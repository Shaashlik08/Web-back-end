const express = require('express');
const path = require('path');
const { calculateBMI, getCategory, isValidNumber } = require('./bmi');
const renderPage = require('./page');

const app = express();
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send(renderPage());
});

app.get('/style.css', (req, res) => {
  res.sendFile(path.join(__dirname, 'style.css'));
});

app.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body || {};

  const errors = {};
  if (!isValidNumber(weight)) errors.weight = 'Enter a weight greater than 0';
  if (!isValidNumber(height)) errors.height = 'Enter a height greater than 0';

  if (errors.weight || errors.height) {
    return res.status(400).send(renderPage({ errors }));
  }

  const bmi = calculateBMI(Number(weight), Number(height));

  if (!Number.isFinite(bmi)) {
    return res.status(400).send(renderPage({
      errors: { height: 'Check the values: the result is too large' }
    }));
  }

  res.send(renderPage({ result: { bmi, category: getCategory(bmi) } }));
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
