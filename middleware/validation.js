// Validation middleware for user data
const validateUser = (req, res, next) => {
  const { name, email, age } = req.body;
  
  const errors = [];

  // Name validation
  if (name && (typeof name !== 'string' || name.trim().length < 2)) {
    errors.push('Name must be at least 2 characters long');
  }

  // Email validation
  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.push('Please provide a valid email address');
    }
  }

  // Age validation
  if (age && (typeof age !== 'number' || age < 1 || age > 120)) {
    errors.push('Age must be a number between 1 and 120');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors
    });
  }

  next();
};

module.exports = {
  validateUser
};