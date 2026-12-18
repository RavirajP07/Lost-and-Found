const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Lost and Found Server is running on port ${PORT}...`);
});

async function initDBWithRetry() {
  const connected = await connectDB();
  if (!connected) {
    console.log('Retrying MongoDB connection in 10 seconds...');
    setTimeout(initDBWithRetry, 10000);
  }
}

initDBWithRetry();
