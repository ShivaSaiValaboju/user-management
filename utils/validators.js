function validateFullName(name) {
  return typeof name === 'string' && name.trim().length > 0;
}

function validateMobileNumber(mob_num) {
  let normalized = mob_num.replace(/^(\+91|0)/, '');
  return /^\d{10}$/.test(normalized) ? normalized : null;
}

function validatePAN(pan) {
  const panUpper = pan.toUpperCase();
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  return panRegex.test(panUpper) ? panUpper : null;
}

module.exports = {
  validateFullName,
  validateMobileNumber,
  validatePAN
};