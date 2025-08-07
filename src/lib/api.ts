const API_URL = 'http://localhost:5000/api'; // Change to your deployed backend URL when ready

export async function register(data: { name: string; email: string; password: string; bio?: string }) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function login(data: { email: string; password: string }) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function getProfile(id: string) {
  const res = await fetch(`${API_URL}/user/${id}`);
  return res.json();
}

export async function createPost(data: { content: string; authorId: string; }) {
  const res = await fetch(`${API_URL}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function getPosts() {
  const res = await fetch(`${API_URL}/posts`);
  return res.json();
}

export async function getUserPosts(userId: string) {
  const res = await fetch(`${API_URL}/posts/user/${userId}`);
  return res.json();
}
