import http from 'k6/http';
import { sleep } from 'k6';
import { JSONPLACEHOLDER_BASE_URL } from '../../src/helpers/baseUrl.js';
import { defaultHeaders } from '../../src/helpers/headers.js';
import { statusOk, responseTime, validateJson } from '../../src/helpers/checks.js';

export function jsonplaceholder() {
  // GET posts
  const posts = http.get(`${JSONPLACEHOLDER_BASE_URL}/posts?_limit=5`);
  statusOk(posts);
  responseTime(posts, 1000);

  // GET comments de um post (relacionamento)
  const comments = http.get(`${JSONPLACEHOLDER_BASE_URL}/posts/1/comments`);
  statusOk(comments);

  // POST
  const postBody = JSON.stringify({
    title: 'k6 performance test',
    body: 'teste de carga com k6',
    userId: 1,
  });
  const newPost = http.post(`${JSONPLACEHOLDER_BASE_URL}/posts`, postBody, { headers: defaultHeaders });
  statusOk(newPost, 201);
  validateJson(newPost, (r) => r.json('id') !== undefined, 'post criado retornou id');

  // PATCH
  const patchBody = JSON.stringify({ title: 'k6 updated' });
  const updated = http.patch(`${JSONPLACEHOLDER_BASE_URL}/posts/1`, patchBody, { headers: defaultHeaders });
  statusOk(updated);

  // DELETE
  const deleted = http.del(`${JSONPLACEHOLDER_BASE_URL}/posts/1`);
  statusOk(deleted);

  sleep(1);
}

export default function () {
  jsonplaceholder();
}
