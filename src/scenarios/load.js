import { dummyjson } from '../../tests/dummyjson/e2e-ecommerce.js';
import { openmeteo } from '../../tests/open-meteo/parametrized.js';
import { jsonplaceholder } from '../../tests/jsonplaceholder/crud.js';

export const options = {
  scenarios: {
    dummyjson: {
      exec: 'dummyjson',
      executor: 'ramping-vus',
      startVUs: 1,
      stages: [
        { duration: '30s', target: 3 },
        { duration: '1m', target: 3 },
        { duration: '30s', target: 0 },
      ],
      gracefulRampDown: '10s',
    },
    openmeteo: {
      exec: 'openmeteo',
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '30s', target: 5 },
        { duration: '1m', target: 5 },
        { duration: '30s', target: 0 },
      ],
      startTime: '2m10s',
      gracefulRampDown: '10s',
    },
    jsonplaceholder: {
      exec: 'jsonplaceholder',
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '30s', target: 3 },
        { duration: '1m', target: 3 },
        { duration: '30s', target: 0 },
      ],
      startTime: '4m20s',
      gracefulRampDown: '10s',
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<1500'],
    http_req_failed: ['rate<0.1'],
    'http_req_duration{scenario:dummyjson}': ['p(95)<1200'],
    'http_req_duration{scenario:openmeteo}': ['p(95)<1200'],
    'http_req_duration{scenario:jsonplaceholder}': ['p(95)<1000'],
  },
};

export { dummyjson, openmeteo, jsonplaceholder };
