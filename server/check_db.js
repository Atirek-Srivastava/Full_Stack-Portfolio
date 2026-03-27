import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Content from './models/Content.js';

dotenv.config();

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  const content = await Content.find({});
  console.log(JSON.stringify(content, null, 2));
  process.exit(0);
}).catch(console.error);
