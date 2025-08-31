exports.handler = async (event, context) => {
  // Enable CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  // Handle preflight OPTIONS request
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    };
  }

  try {
    // Get the deployed domain
    const deployedDomain = process.env.DEPLOYED_DOMAIN || 
                          process.env.URL || 
                          'https://your-site.netlify.app';

    const response = {
      code: 0,
      data: {
        redirectUrl: deployedDomain
      }
    };

    console.log('FSL Callback requested:', {
      timestamp: new Date().toISOString(),
      userAgent: event.headers['User-Agent'],
      ip: event.headers['client-ip'],
      response: response
    });

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(response)
    };

  } catch (error) {
    console.error('Error in FSL callback:', error);
    
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        code: 1,
        error: 'Internal server error'
      })
    };
  }
};
