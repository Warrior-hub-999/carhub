require('dotenv').config();
const mongoose = require('mongoose');
const Part = require('./src/models/Part');
const Service = require('./src/models/Service');
const User = require('./src/models/User');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB...');

  // Get admin user
  const admin = await User.findOne({ role: 'admin' });
  if (!admin) { console.log('No admin user found! Run makeAdmin.js first.'); process.exit(1); }
  console.log('Using admin:', admin.email);

  // Clear existing data
  await Part.deleteMany({});
  await Service.deleteMany({});
  console.log('Cleared existing parts and services...');

  // Add Parts
  const parts = await Part.insertMany([
    { name: 'Brake Pad Set', description: 'High performance ceramic brake pads for smooth and quiet braking.', price: 1499, stock: 20, category: 'Brakes', brand: 'Bosch', carBrand: 'Toyota', carModel: 'Corolla', createdBy: admin._id },
    { name: 'Engine Oil Filter', description: 'Premium oil filter to keep your engine clean and running efficiently.', price: 299, stock: 50, category: 'Engine', brand: 'Mann', carBrand: 'Honda', carModel: 'City', createdBy: admin._id },
    { name: 'Car Battery 60Ah', description: 'Maintenance free car battery with 24 month warranty.', price: 4999, stock: 15, category: 'Electrical', brand: 'Exide', carBrand: 'Maruti', carModel: 'Swift', createdBy: admin._id },
    { name: 'Front Shock Absorber', description: 'OEM quality shock absorber for smooth ride and better handling.', price: 2499, stock: 10, category: 'Suspension', brand: 'Gabriel', carBrand: 'Hyundai', carModel: 'i20', createdBy: admin._id },
    { name: 'Clutch Plate Set', description: 'Complete clutch kit including pressure plate, disc and bearing.', price: 3999, stock: 8, category: 'Transmission', brand: 'Valeo', carBrand: 'Maruti', carModel: 'Alto', createdBy: admin._id },
    { name: 'Radiator Coolant 1L', description: 'Premium coolant to prevent overheating and corrosion.', price: 399, stock: 40, category: 'Cooling', brand: 'Prestone', carBrand: '', carModel: '', createdBy: admin._id },
    { name: 'Spark Plug Set (4pc)', description: 'Iridium spark plugs for better fuel efficiency and performance.', price: 1199, stock: 30, category: 'Engine', brand: 'NGK', carBrand: 'Honda', carModel: 'Civic', createdBy: admin._id },
    { name: 'Air Filter', description: 'High flow air filter for improved engine performance.', price: 499, stock: 25, category: 'Engine', brand: 'K&N', carBrand: 'Toyota', carModel: 'Innova', createdBy: admin._id },
    { name: 'Wiper Blade Set', description: 'All-season wiper blades for clear visibility in rain.', price: 699, stock: 35, category: 'Body', brand: 'Bosch', carBrand: '', carModel: '', createdBy: admin._id },
    { name: 'Alloy Wheel 15 inch', description: 'Stylish alloy wheels with 5-hole pattern. Set of 4.', price: 12999, stock: 5, category: 'Tyres & Wheels', brand: 'OZ Racing', carBrand: 'Hyundai', carModel: 'Creta', createdBy: admin._id },
  ]);
  console.log(`✅ Added ${parts.length} parts`);

  // Add Services
  const services = await Service.insertMany([
    { name: 'Full Oil Change', description: 'Complete engine oil and filter replacement with quality synthetic oil.', price: 599, duration: '30-45 mins', category: 'Oil Change', isAvailable: true, createdBy: admin._id },
    { name: 'Brake Inspection & Service', description: 'Full brake system check including pads, discs, fluid and callipers.', price: 999, duration: '1-2 hours', category: 'Brake Service', isAvailable: true, createdBy: admin._id },
    { name: 'Tyre Rotation & Balancing', description: 'Rotate all 4 tyres and balance for even wear and smooth driving.', price: 499, duration: '45-60 mins', category: 'Tyre Service', isAvailable: true, createdBy: admin._id },
    { name: 'AC Service & Gas Refill', description: 'Complete AC service including cleaning, gas refill and performance check.', price: 1499, duration: '2-3 hours', category: 'AC Service', isAvailable: true, createdBy: admin._id },
    { name: 'Full Car Inspection', description: 'Comprehensive 50-point inspection covering engine, brakes, suspension and electricals.', price: 799, duration: '1-2 hours', category: 'General Inspection', isAvailable: true, createdBy: admin._id },
  ]);
  console.log(`✅ Added ${services.length} services`);

  console.log('\n🎉 Seed complete! Your shop now has sample data.');
  console.log('Go to your website and refresh the Parts and Services pages.');
  mongoose.disconnect();
}

seed().catch(err => { console.error(err); process.exit(1); });
