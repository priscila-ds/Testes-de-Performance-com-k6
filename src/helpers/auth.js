import http from 'k6/http';
import { DUMMYJSON_BASE_URL } from './baseUrl.js';
import { defaultHeaders } from './headers.js';

let cachedToken = null;

export function getDummyJSONToken() {
  if (cachedToken) return cachedToken;

  const user = __ENV.DUMMYJSON_USER;
  const pass = __ENV.DUMMYJSON_PASS;

  if (!user || !pass) {
    console.log('Aviso: DUMMYJSON_USER/PASS não definidos; usando token de demonstração simulado.');
    cachedToken = 'fake-demo-token';
    return cachedToken;
  }

  const res = http.post(
    `${DUMMYJSON_BASE_URL}/auth/login`,
    JSON.stringify({ username: user, password: pass }),
    { headers: defaultHeaders }
  );

  if (res.status !== 200) {
    console.error(`Falha no login DummyJSON: ${res.status} ${res.body}`);
    return null;
  }

  try {
    cachedToken = res.json('token');
  } catch (e) {
    console.error('Não foi possível extrair token do login DummyJSON');
    cachedToken = null;
  }

  return cachedToken;
}
