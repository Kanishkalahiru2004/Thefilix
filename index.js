const app = require('../server');
const { connectDB, initializeDatabase } = require('../database');

let dbReady;

module.exports = async (req, res) => {
  try {
    if (!dbReady) {
      dbReady = connectDB().then(async () => {
        await initializeDatabase();
      });
    }

    await dbReady;
    return app(req, res);
  } catch (error) {
    console.error('Serverless startup error:', error);
    return res.status(500).json({ error: 'Server startup failed' });
  }
};

