// In-memory database for Task 4


let users = [
  {
    id: 1,
    name: 'John Sailket',
    email: 'john@sailket.com',
    age: 28,
    createdAt: new Date('2024-01-15').toISOString()
  },
  {
    id: 2,
    name: 'Jane Systems',
    email: 'jane@sailket.com',
    age: 32,
    createdAt: new Date('2024-01-16').toISOString()
  },
  {
    id: 3,
    name: 'Mike Developer',
    email: 'mike@sailket.com',
    age: 25,
    createdAt: new Date('2024-01-17').toISOString()
  }
];

let nextId = 4;

class User {
  // Get all users
  static getAll() {
    return users.map(user => ({
      ...user,
      createdAt: user.createdAt || new Date().toISOString()
    }));
  }

  // Get user by ID
  static getById(id) {
    const user = users.find(user => user.id === parseInt(id));
    return user ? { ...user } : null;
  }

  // Create new user
  static create(userData) {
    // Validate required fields
    if (!userData.name || !userData.email || !userData.age) {
      throw new Error('Name, email, and age are required');
    }

    // Check if email already exists
    const existingUser = users.find(user => user.email === userData.email);
    if (existingUser) {
      throw new Error('Email already exists');
    }

    const newUser = {
      id: nextId++,
      name: userData.name.trim(),
      email: userData.email.toLowerCase().trim(),
      age: parseInt(userData.age),
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    return newUser;
  }

  // Update user
  static update(id, userData) {
    const userIndex = users.findIndex(user => user.id === parseInt(id));
    
    if (userIndex === -1) {
      throw new Error('User not found');
    }

    // Check if email is being changed and if it already exists
    if (userData.email && userData.email !== users[userIndex].email) {
      const emailExists = users.some(user => 
        user.email === userData.email && user.id !== parseInt(id)
      );
      if (emailExists) {
        throw new Error('Email already exists');
      }
    }

    const updatedUser = {
      ...users[userIndex],
      ...userData,
      id: parseInt(id), // Ensure ID doesn't change
      age: userData.age ? parseInt(userData.age) : users[userIndex].age,
      email: userData.email ? userData.email.toLowerCase().trim() : users[userIndex].email,
      name: userData.name ? userData.name.trim() : users[userIndex].name
    };

    users[userIndex] = updatedUser;
    return updatedUser;
  }

  // Delete user
  static delete(id) {
    const userIndex = users.findIndex(user => user.id === parseInt(id));
    
    if (userIndex === -1) {
      throw new Error('User not found');
    }

    const deletedUser = users[userIndex];
    users.splice(userIndex, 1);
    return deletedUser;
  }

  // Get users count
  static getCount() {
    return users.length;
  }
}

module.exports = User;