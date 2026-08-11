import { SharedArray } from 'k6/data';

const PRODUCTS_FILE = __ENV.PRODUCTS_PATH || '../data/products.json';
const COORDS_FILE = __ENV.COORDS_PATH || '../data/coordinates.csv';

function parseCsv(filePath) {
  const content = open(filePath);
  const lines = content.split('\n').filter((l) => l.trim() !== '');
  const headers = lines[0].split(',').map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const values = line.split(',').map((v) => v.trim());
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = values[i];
    });
    obj.lat = parseFloat(obj.lat);
    obj.lon = parseFloat(obj.lon);
    return obj;
  });
}

export const products = new SharedArray('products', function () {
  return JSON.parse(open(PRODUCTS_FILE));
});

export const coordinates = new SharedArray('coordinates', function () {
  return parseCsv(COORDS_FILE);
});
