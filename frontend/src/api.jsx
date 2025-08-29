export async function fetchAPI(endpoint, options = {}) {
  const res = await fetch(`/api/${endpoint}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  return res.json();
}
