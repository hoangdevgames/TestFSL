const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Get the deployed domain from environment or use a default
const getDeployedDomain = () => {
  return process.env.DEPLOYED_DOMAIN || process.env.VERCEL_URL || 'http://localhost:3000';
};

// FSL Callback API endpoint
app.get('/api/app/fslCallback', (req, res) => {
  try {
    const deployedDomain = getDeployedDomain();
    
    const response = {
      code: 0,
      data: {
        redirectUrl: deployedDomain
      }
    };
    
    console.log('FSL Callback requested:', {
      timestamp: new Date().toISOString(),
      userAgent: req.get('User-Agent'),
      ip: req.ip,
      response: response
    });
    
    res.status(200).json(response);
  } catch (error) {
    console.error('Error in FSL callback:', error);
    res.status(500).json({
      code: 1,
      error: 'Internal server error'
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'FSL Callback Server is running',
    endpoints: {
      fslCallback: '/api/app/fslCallback',
      health: '/health'
    },
    deployedDomain: getDeployedDomain()
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    code: 1,
    error: 'Endpoint not found'
  });
});

// Error handler
app.use((error, req, res, next) => {
  console.error('Server error:', error);
  res.status(500).json({
    code: 1,
    error: 'Internal server error'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 FSL Callback Server running on port ${PORT}`);
  console.log(`📍 FSL Callback endpoint: http://localhost:${PORT}/api/app/fslCallback`);
  console.log(`🌐 Deployed domain: ${getDeployedDomain()}`);
});

module.exports = app;
