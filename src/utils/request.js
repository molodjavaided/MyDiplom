export function request(path, method, data) {
  return fetch('http://localhost:3000' + path, { // Убираем /api, т.к. JSON Server на порту 3000
    headers: {
      'content-type': 'application/json',
    },
    method: method || 'GET',
    body: data ? JSON.stringify(data) : undefined,
  }).then((res) => res.json());
}