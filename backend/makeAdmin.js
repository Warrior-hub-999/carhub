require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const u = await User.findOneAndUpdate(
    { email: 'abcd@gmail.com' },
    { role: 'admin' },
    { new: true }
  );
  if (u) {
    console.log('Success! Role is now:', u.role);
    console.log('User:', u.name, u.email);
  } else {
    console.log('User not found! Check the email.');
  }
  mongoose.disconnect();
});
