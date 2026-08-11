import { check } from 'k6';

export function statusOk(res, expected = 200) {
  check(res, { [`status é ${expected}`]: (r) => r.status === expected });
}

export function responseTime(res, thresholdMs = 500) {
  check(res, { [`response time < ${thresholdMs}ms`]: (r) => r.timings.duration < thresholdMs });
}

export function validateJson(res, predicate, name = 'validação JSON') {
  check(res, { [name]: (r) => predicate(r) });
}
