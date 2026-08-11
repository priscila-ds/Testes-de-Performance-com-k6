import http from 'k6/http';
import { sleep } from 'k6';
import { OPEN_METEO_BASE_URL } from '../../src/helpers/baseUrl.js';
import { statusOk, responseTime, validateJson } from '../../src/helpers/checks.js';
import { coordinates } from '../../src/helpers/data.js';

function randomCoord() {
  return coordinates[Math.floor(Math.random() * coordinates.length)];
}

export function openmeteo() {
  const c = randomCoord();
  const url = `${OPEN_METEO_BASE_URL}/forecast?latitude=${c.lat}&longitude=${c.lon}&current_weather=true`;
  const res = http.get(url);

  statusOk(res);
  responseTime(res, 1500);
  validateJson(res, (r) => r.json('current_weather') !== undefined, 'resposta contém current_weather');

  sleep(1);
}

export default function () {
  openmeteo();
}
