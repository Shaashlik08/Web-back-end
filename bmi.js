function isValidNumber(value) {
  if (typeof value !== 'string' || value.trim() === '') return false;
  const number = Number(value);
  return Number.isFinite(number) && number > 0;
}

function calculateBMI(weight, height) {
  return Math.round((weight / (height * height)) * 10) / 10;
}

function getCategory(bmi) {
  if (bmi < 18.5) return { name: 'Underweight', className: 'underweight' };
  if (bmi < 25) return { name: 'Normal weight', className: 'normal' };
  if (bmi < 30) return { name: 'Overweight', className: 'overweight' };
  return { name: 'Obese', className: 'obese' };
}

module.exports = { isValidNumber, calculateBMI, getCategory };
