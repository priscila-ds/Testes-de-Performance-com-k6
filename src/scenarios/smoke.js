import { dummyjson } from '../../tests/dummyjson/e2e-ecommerce.js';
import { openmeteo } from '../../tests/open-meteo/parametrized.js';
import { jsonplaceholder } from '../../tests/jsonplaceholder/crud.js';

export const options = {
  scenarios: {
    dummyjson: {
      exec: 'dummyjson',
      executor: 'constant-vus',
      vus: 1,
      duration: '30s',
      gracefulStop: '5s',
    },
    openmeteo: {
      exec: 'openmeteo',
      executor: 'constant-vus',
      vus: 1,
      duration: '30s',
      startTime: '35s',
      gracefulStop: '5s',
    },
    jsonplaceholder: {
      exec: 'jsonplaceholder',
      executor: 'constant-vus',
      vus: 1,
      duration: '30s',
      startTime: '70s',
      gracefulStop: '5s',
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<1500'],
    http_req_failed: ['rate<0.1'],
  },
};

export { dummyjson, openmeteo, jsonplaceholder };
