import 'dotenv/config';
import { connectDatabase } from './src/config/database.js';
import { app } from './src/app.js';
import { startJobs } from './src/services/jobs/reminderJob.js';
const port = process.env.PORT || 5000;
connectDatabase().then(startJobs).catch(() => console.warn('Starting without a database; API requests will report database unavailable.'));
app.listen(port, () => console.log(`Careloop API listening on ${port}`));
