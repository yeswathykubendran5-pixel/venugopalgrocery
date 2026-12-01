import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Product } from './models/Product.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/venugopal_groceries';

export const initialProducts = [
  // Rice & Grains
  { id:'p1', name:'Ponni Rice', category:'rice-grains', categoryLabel:'Rice & Grains', section:'groceries', price:60, unit:'1 kg', image:'https://images.unsplash.com/photo-1536304993881-ff86e59ba2f4?w=400&q=80', discount:0, stock:100, rating:4.5, reviews:120 },
  { id:'p2', name:'Basmati Rice', category:'rice-grains', categoryLabel:'Rice & Grains', section:'groceries', price:120, unit:'1 kg', image:'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80', discount:5, stock:80, rating:4.7, reviews:98 },
  { id:'p3', name:'Idly Rice', category:'rice-grains', categoryLabel:'Rice & Grains', section:'groceries', price:70, unit:'1 kg', image:'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80', discount:0, stock:90, rating:4.4, reviews:76 },
  { id:'p4', name:'Wheat', category:'rice-grains', categoryLabel:'Rice & Grains', section:'groceries', price:30, unit:'1 kg', image:'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=80', discount:0, stock:200, rating:4.3, reviews:55 },
  { id:'p5', name:'Rava', category:'rice-grains', categoryLabel:'Rice & Grains', section:'groceries', price:50, unit:'1 kg', image:'https://images.unsplash.com/photo-1568051243851-f9b136146e97?w=400&q=80', discount:0, stock:150, rating:4.2, reviews:42 },
  { id:'p6', name:'Maida', category:'rice-grains', categoryLabel:'Rice & Grains', section:'groceries', price:55, unit:'1 kg', image:'https://images.unsplash.com/photo-1589928007139-3206adb6a0f5?w=400&q=80', discount:0, stock:120, rating:4.1, reviews:38 },

  // Pulses & Dals
  { id:'p7', name:'Toor Dal', category:'pulses-dals', categoryLabel:'Pulses & Dals', section:'groceries', price:80, unit:'1 kg', image:'https://images.unsplash.com/photo-1612257999756-6c3f516fb29c?w=400&q=80', discount:0, stock:90, rating:4.6, reviews:88 },
  { id:'p8', name:'Urad Dal', category:'pulses-dals', categoryLabel:'Pulses & Dals', section:'groceries', price:90, unit:'1 kg', image:'https://images.unsplash.com/photo-1585996374778-b22a5bcd6ece?w=400&q=80', discount:0, stock:80, rating:4.5, reviews:67 },
  { id:'p9', name:'Channa Dal', category:'pulses-dals', categoryLabel:'Pulses & Dals', section:'groceries', price:75, unit:'1 kg', image:'https://images.unsplash.com/photo-1593488517778-af55bb7c7f79?w=400&q=80', discount:10, stock:70, rating:4.4, reviews:55 },
  { id:'p10', name:'Moong Dal', category:'pulses-dals', categoryLabel:'Pulses & Dals', section:'groceries', price:70, unit:'1 kg', image:'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=400&q=80', discount:0, stock:60, rating:4.3, reviews:44 },
  { id:'p11', name:'Green Gram', category:'pulses-dals', categoryLabel:'Pulses & Dals', section:'groceries', price:85, unit:'1 kg', image:'https://images.unsplash.com/photo-1573246123716-6b1782bfc499?w=400&q=80', discount:0, stock:50, rating:4.2, reviews:33 },

  // Oils
  { id:'p12', name:'Sunflower Oil', category:'oils', categoryLabel:'Oils', section:'groceries', price:150, unit:'1 L', image:'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80', discount:5, stock:60, rating:4.5, reviews:110 },
  { id:'p13', name:'Groundnut Oil', category:'oils', categoryLabel:'Oils', section:'groceries', price:140, unit:'1 L', image:'https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?w=400&q=80', discount:0, stock:50, rating:4.4, reviews:88 },
  { id:'p14', name:'Coconut Oil', category:'oils', categoryLabel:'Oils', section:'groceries', price:160, unit:'1 L', image:'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=400&q=80', discount:0, stock:40, rating:4.6, reviews:97 },
  { id:'p15', name:'Gingelly Oil', category:'oils', categoryLabel:'Oils', section:'groceries', price:155, unit:'500 ml', image:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80', discount:0, stock:35, rating:4.3, reviews:62 },

  // Spices & Masala
  { id:'p16', name:'Turmeric Powder', category:'spices-masala', categoryLabel:'Spices & Masala', section:'groceries', price:40, unit:'100 g', image:'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&q=80', discount:0, stock:200, rating:4.5, reviews:140 },
  { id:'p17', name:'Chilli Powder', category:'spices-masala', categoryLabel:'Spices & Masala', section:'groceries', price:45, unit:'100 g', image:'https://images.unsplash.com/photo-1627485937980-221c88ac04f9?w=400&q=80', discount:0, stock:180, rating:4.4, reviews:118 },
  { id:'p18', name:'Coriander Powder', category:'spices-masala', categoryLabel:'Spices & Masala', section:'groceries', price:38, unit:'100 g', image:'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?w=400&q=80', discount:0, stock:160, rating:4.3, reviews:95 },
  { id:'p19', name:'Pepper', category:'spices-masala', categoryLabel:'Spices & Masala', section:'groceries', price:55, unit:'50 g', image:'https://images.unsplash.com/photo-1599909946830-0100bbcf8b35?w=400&q=80', discount:10, stock:120, rating:4.6, reviews:77 },
  { id:'p20', name:'Cumin', category:'spices-masala', categoryLabel:'Spices & Masala', section:'groceries', price:42, unit:'100 g', image:'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80', discount:0, stock:100, rating:4.4, reviews:63 },
  { id:'p21', name:'Mustard Seeds', category:'spices-masala', categoryLabel:'Spices & Masala', section:'groceries', price:48, unit:'100 g', image:'https://images.unsplash.com/photo-1612532275214-e4ca76d0e4d1?w=400&q=80', discount:0, stock:90, rating:4.2, reviews:51 },

  // Other Grocery Items
  { id:'p22', name:'Sugar', category:'other-grocery', categoryLabel:'Other Grocery', section:'groceries', price:40, unit:'1 kg', image:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80', discount:0, stock:300, rating:4.3, reviews:88 },
  { id:'p23', name:'Salt', category:'other-grocery', categoryLabel:'Other Grocery', section:'groceries', price:20, unit:'1 kg', image:'https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?w=400&q=80', discount:0, stock:400, rating:4.1, reviews:66 },
  { id:'p24', name:'Jaggery', category:'other-grocery', categoryLabel:'Other Grocery', section:'groceries', price:30, unit:'1 kg', image:'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=400&q=80', discount:0, stock:120, rating:4.4, reviews:55 },
  { id:'p25', name:'Tea Powder', category:'other-grocery', categoryLabel:'Other Grocery', section:'groceries', price:150, unit:'500 g', image:'https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=400&q=80', discount:5, stock:90, rating:4.6, reviews:132 },
  { id:'p26', name:'Coffee Powder', category:'other-grocery', categoryLabel:'Other Grocery', section:'groceries', price:250, unit:'500 g', image:'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&q=80', discount:0, stock:70, rating:4.7, reviews:144 },
  { id:'p27', name:'Biscuits', category:'other-grocery', categoryLabel:'Other Grocery', section:'groceries', price:30, unit:'1 pack', image:'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80', discount:0, stock:200, rating:4.3, reviews:77 },
  { id:'p28', name:'Snacks', category:'other-grocery', categoryLabel:'Other Grocery', section:'groceries', price:50, unit:'1 pack', image:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', discount:10, stock:150, rating:4.5, reviews:99 },
  { id:'p29', name:'Soaps', category:'other-grocery', categoryLabel:'Other Grocery', section:'groceries', price:45, unit:'1 pc', image:'https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?w=400&q=80', discount:0, stock:200, rating:4.2, reviews:60 },
  { id:'p30', name:'Detergents', category:'other-grocery', categoryLabel:'Other Grocery', section:'groceries', price:120, unit:'1 kg', image:'https://images.unsplash.com/photo-1585237672814-8f85a8118bf6?w=400&q=80', discount:0, stock:100, rating:4.3, reviews:48 },

  // Stationery
  { id:'s1', name:'Pens', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:25, unit:'1 pc', image:'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&q=80', discount:0, stock:500, rating:4.4, reviews:200 },
  { id:'s2', name:'Pencils', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:10, unit:'1 pc', image:'https://images.unsplash.com/photo-1512237798647-84b57b22b517?w=400&q=80', discount:0, stock:600, rating:4.3, reviews:180 },
  { id:'s3', name:'Erasers', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:5, unit:'1 pc', image:'https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?w=400&q=80', discount:0, stock:400, rating:4.1, reviews:95 },
  { id:'s4', name:'Sharpeners', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:12, unit:'1 pc', image:'https://images.unsplash.com/photo-1560785477-d43d2b51b7ef?w=400&q=80', discount:0, stock:300, rating:4.2, reviews:72 },
  { id:'s5', name:'Notebooks', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:50, unit:'1 pc', image:'https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=400&q=80', discount:5, stock:250, rating:4.6, reviews:155 },
  { id:'s6', name:'Long Notebooks', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:70, unit:'1 pc', image:'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&q=80', discount:0, stock:200, rating:4.5, reviews:120 },
  { id:'s7', name:'A4 Sheets', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:30, unit:'1 ream', image:'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=400&q=80', discount:0, stock:300, rating:4.3, reviews:88 },
  { id:'s8', name:'Drawing Books', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:60, unit:'1 pc', image:'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80', discount:0, stock:150, rating:4.4, reviews:67 },
  { id:'s9', name:'Colour Pencils', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:45, unit:'12 pcs', image:'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400&q=80', discount:10, stock:200, rating:4.7, reviews:188 },
  { id:'s10', name:'Sketch Pens', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:55, unit:'12 pcs', image:'https://images.unsplash.com/photo-1522541893278-a78e3f38b234?w=400&q=80', discount:0, stock:180, rating:4.5, reviews:144 },
  { id:'s11', name:'Crayons', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:35, unit:'16 pcs', image:'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400&q=80', discount:0, stock:160, rating:4.4, reviews:110 },
  { id:'s12', name:'Geometry Box', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:80, unit:'1 set', image:'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=400&q=80', discount:0, stock:120, rating:4.3, reviews:85 },
  { id:'s13', name:'Scales', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:70, unit:'1 pc', image:'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=400&q=80', discount:0, stock:100, rating:4.2, reviews:60 },
  { id:'s14', name:'Files', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:20, unit:'1 pc', image:'https://images.unsplash.com/photo-1568667256549-094345857637?w=400&q=80', discount:0, stock:300, rating:4.1, reviews:45 },
  { id:'s15', name:'Staplers', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:95, unit:'1 pc', image:'https://images.unsplash.com/photo-1563298723-dcfebaa392e3?w=400&q=80', discount:0, stock:80, rating:4.3, reviews:55 },
  { id:'s16', name:'Glue', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:30, unit:'1 tube', image:'https://images.unsplash.com/photo-1517697471339-4aa32003c11a?w=400&q=80', discount:0, stock:200, rating:4.2, reviews:42 },
  { id:'s17', name:'School Bags', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:1200, unit:'1 pc', image:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&q=80', discount:15, stock:50, rating:4.6, reviews:132 },
  { id:'s18', name:'Exam Pads', category:'stationery', categoryLabel:'Stationery', section:'stationery', price:25, unit:'1 pc', image:'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&q=80', discount:0, stock:150, rating:4.3, reviews:68 }
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');
    await Product.deleteMany({});
    await Product.insertMany(initialProducts);
    console.log('✅ Successfully seeded all 48 grocery and stationery products into MongoDB!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

if (process.argv[1].endsWith('seed.js')) {
  seed();
}
