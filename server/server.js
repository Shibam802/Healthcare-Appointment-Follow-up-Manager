import 'dotenv/config';
import { connectDatabase } from './src/config/database.js';
import { app } from './src/app.js';
import { startJobs } from './src/services/jobs/reminderJob.js';

const port = process.env.PORT || 5000;

try {
  await connectDatabase();
  startJobs();
  app.listen(port, () => console.log(`Careloop API listening on ${port}`));
} catch (error) {
  console.error(`MongoDB connection failed: ${error.message}`);
  console.error('Start the MongoDB service and verify MONGODB_URI in .env before starting the API.');
  process.exit(1);
}
