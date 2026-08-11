import http from 'k6/http';
import { sleep } from 'k6';
import { DUMMYJSON_BASE_URL } from '../../src/helpers/baseUrl.js';
import { getDummyJSONToken } from '../../src/helpers/auth.js';
import { defaultHeaders } from '../../src/helpers/headers.js';
import { statusOk, responseTime, validateJson } from '../../src/helpers/checks.js';
import { products } from '../../src/helpers/data.js';

function randomProduct() {
  return products[Math.floor(Math.random() * products.length)];
}

export function dummyjson() {
  const useAuth = __ENV.DUMMYJSON_USER && __ENV.DUMMYJSON_PASS;
  const token = useAuth ? getDummyJSONToken() : null;

  // Listar produtos
  const listRes = http.get(`${DUMMYJSON_BASE_URL}/products?limit=10`, { headers: defaultHeaders });
  statusOk(listRes);
  responseTime(listRes, 1200);

  // Buscar produto por nome vindo da massa de dados
  const product = randomProduct();
  const searchRes = http.get(`${DUMMYJSON_BASE_URL}/products/search?q=${encodeURIComponent(product.name)}`, {
    headers: defaultHeaders,
  });
  statusOk(searchRes);
  responseTime(searchRes, 1500);

  // Detalhe do produto
  const detailRes = http.get(`${DUMMYJSON_BASE_URL}/products/${product.id}`, { headers: defaultHeaders });
  statusOk(detailRes);

  if (useAuth && token) {
    const authHeaders = { ...defaultHeaders, Authorization: `Bearer ${token}` };
    const cartBody = JSON.stringify({
      userId: 1,
      products: [{ id: product.id, quantity: 1 }],
    });
    const cartRes = http.post(`${DUMMYJSON_BASE_URL}/carts/add`, cartBody, { headers: authHeaders });
    statusOk(cartRes, 200);
    validateJson(cartRes, (r) => r.json('id') !== undefined, 'carrinho retornou id');
  }

  sleep(1);
}

export default function () {
  dummyjson();
}
