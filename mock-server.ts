import http from 'node:http';
import { env } from './config/env';

const LOGIN_PAGE_HTML = `<!doctype html>
<html>
<body>
  <input id="username" type="text" />
  <input id="password" type="password" />
  <button id="login-btn" type="button">Login</button>
  <p id="error-msg"></p>
  <h1 id="welcome"></h1>
  <script>
    document.getElementById('login-btn').addEventListener('click', () => {
      const user = document.getElementById('username').value;
      const pass = document.getElementById('password').value;
      if (user === '${env.username}' && pass === '${env.password}') {
        document.getElementById('error-msg').textContent = '';
        document.getElementById('welcome').textContent = 'Welcome, ' + user;
      } else {
        document.getElementById('welcome').textContent = '';
        document.getElementById('error-msg').textContent = 'Invalid username or password';
      }
    });
  </script>
</body>
</html>`;

export default async function startTestServer(): Promise<() => Promise<void>> {
  const port = Number(new URL(env.baseUrl).port) || 4173;
  const server = http.createServer((_req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(LOGIN_PAGE_HTML);
  });

  await new Promise<void>((resolve) => server.listen(port, '127.0.0.1', resolve));

  return async () => {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  };
}
