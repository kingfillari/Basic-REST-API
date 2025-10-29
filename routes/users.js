const express = require('express');
const router = express.Router();
const User = require('../models/User');

// GET /api/users - Get all users
router.get('/', (req, res) => {
  try {
    const users = User.getAll();
    
    res.json({
      success: true,
      message: 'Users retrieved successfully',
      data: users,
      count: users.length,
      total: User.getCount()
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve users',
      error: error.message
    });
  }
});

// GET /api/users/:id - Get user by ID
router.get('/:id', (req, res) => {
  try {
    const user = User.getById(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: `User with ID ${req.params.id} not found`
      });
    }

    res.json({
      success: true,
      message: 'User retrieved successfully',
      data: user
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve user',
      error: error.message
    });
  }
});

// POST /api/users - Create new user
router.post('/', (req, res) => {
  try {
    const { name, email, age } = req.body;

    // Basic validation
    if (!name || !email || !age) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and age are required fields',
        required: ['name', 'email', 'age']
      });
    }

    if (typeof age !== 'number' || age < 1 || age > 120) {
      return res.status(400).json({
        success: false,
        message: 'Age must be a valid number between 1 and 120'
      });
    }

    const newUser = User.create({ name, email, age });
    
    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: newUser
    });
  } catch (error) {
    console.error('Create user error:', error);
    
    if (error.message.includes('required') || error.message.includes('Email already exists')) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to create user',
      error: error.message
    });
  }
});

// PUT /api/users/:id - Update user
router.put('/:id', (req, res) => {
  try {
    const { name, email, age } = req.body;

    // Check if at least one field is provided
    if (!name && !email && !age) {
      return res.status(400).json({
        success: false,
        message: 'At least one field (name, email, or age) must be provided for update'
      });
    }

    const updatedUser = User.update(req.params.id, { name, email, age });

    res.json({
      success: true,
      message: 'User updated successfully',
      data: updatedUser
    });
  } catch (error) {
    console.error('Update user error:', error);
    
    if (error.message.includes('not found') || error.message.includes('Email already exists')) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to update user',
      error: error.message
    });
  }
});

// DELETE /api/users/:id - Delete user
router.delete('/:id', (req, res) => {
  try {
    const deletedUser = User.delete(req.params.id);
    
    res.json({
      success: true,
      message: 'User deleted successfully',
      data: deletedUser
    });
  } catch (error) {
    console.error('Delete user error:', error);
    
    if (error.message.includes('not found')) {
      return res.status(404).json({
        success: false,
        message: error.message
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to delete user',
      error: error.message
    });
  }
});

module.exports = router;