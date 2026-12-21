// A live process can still be unable to serve database-backed requests.
function registerHealth(app, connection) {
  app.get('/api/live', (_req, res) => res.json({ status: 'alive' }));
  app.get('/api/health', (_req, res) => {
    const ready = connection.readyState === 1;
    res.set('Cache-Control', 'no-store');
    res.status(ready ? 200 : 503).json({
      status: ready ? 'ready' : 'unavailable',
      database: ready ? 'Connected' : 'Disconnected',
      timestamp: new Date()
    });
  });
}

module.exports = registerHealth;
