module.exports = {
  testDir: './e2e',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:3000',
    ...(process.env.PLAYWRIGHT_BROWSER_PATH && {
      launchOptions: { executablePath: process.env.PLAYWRIGHT_BROWSER_PATH },
    }),
  },
  webServer: {
    command: 'node src/server.js',
    url: 'http://localhost:3000/login.html',
    reuseExistingServer: true,
  },
};
