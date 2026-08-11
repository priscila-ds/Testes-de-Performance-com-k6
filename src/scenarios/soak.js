import { localapi } from '../../tests/local-api/flow.js';

export const options = {
  scenarios: {
    soak: {
      exec: 'localapi',
      executor: 'constant-vus',
      vus: 10,
      duration: '5m',
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<1500'],
    http_req_failed: ['rate<0.05'],
  },
};

export { localapi };
