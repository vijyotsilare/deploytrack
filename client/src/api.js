export async function api(path, method = 'GET', body) {
  const token = localStorage.getItem('token');
  const res = await fetch(`http://localhost:3000/api${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  const data = await res.json();
  if (res.status === 401 && token) {
    localStorage.clear();
    window.location.reload();
  }
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const formData = (form) => Object.fromEntries(new FormData(form));