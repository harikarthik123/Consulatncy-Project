import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();

const seedAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@gmail.com' });
    
    if (existingAdmin) {
      console.log('ℹ️  Admin user already exists');
      // Update password if needed
      existingAdmin.password = '123';
      existingAdmin.role = 'admin';
      existingAdmin.isActive = true;
      await existingAdmin.save();
      console.log('✅ Admin user updated');
    } else {
      // Create admin user
      const admin = await User.create({
        name: 'Admin',
        email: 'admin@gmail.com',
        password: '123',
        role: 'admin',
        isActive: true
      });
      console.log('✅ Admin user created successfully');
      console.log('   Email: admin@gmail.com');
      console.log('   Password: 123');
    }

    await mongoose.connection.close();
    console.log('✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();

