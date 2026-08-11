import http from 'k6/http';
import { sleep } from 'k6';
import { LOCAL_API_BASE_URL } from '../../src/helpers/baseUrl.js';
import { defaultHeaders } from '../../src/helpers/headers.js';
import { statusOk, responseTime, validateJson } from '../../src/helpers/checks.js';

export function localapi() {
  // Health check
  const health = http.get(`${LOCAL_API_BASE_URL}/health`);
  statusOk(health);

  // Listar produtos
  const products = http.get(`${LOCAL_API_BASE_URL}/products`);
  statusOk(products);

  // Detalhe do produto
  const product = http.get(`${LOCAL_API_BASE_URL}/products/1`);
  statusOk(product);

  // Criar pedido
  const orderBody = JSON.stringify({
    items: [{ id: 1, price: 3500, qty: 1 }],
  });
  const order = http.post(`${LOCAL_API_BASE_URL}/orders`, orderBody, { headers: defaultHeaders });
  statusOk(order, 201);
  validateJson(order, (r) => r.json('total') !== undefined, 'pedido retornou total');

  // Endpoint lento
  const slow = http.get(`${LOCAL_API_BASE_URL}/slow`);
  statusOk(slow);
  responseTime(slow, 1000);

  // Endpoint com falha aleatória
  const error = http.get(`${LOCAL_API_BASE_URL}/error`);
  validateJson(error, (r) => r.status === 200 || r.status === 500, 'endpoint /error respondeu');

  sleep(0.5);
}

export default function () {
  localapi();
}
