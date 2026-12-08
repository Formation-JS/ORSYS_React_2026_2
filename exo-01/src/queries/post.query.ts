import type { Post, PostData } from '../@types/post';


export async function addPost(data: PostData): Promise<Post> {

  const response = await fetch('http://localhost:3000/api/posts', {
    method: 'POST',
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify(data)
  });

  return await response.json();
}

export async function getAllPosts(): Promise<Post[]> {

  // ↓ Latence pour la démo
  await (new Promise(resolve => setTimeout(resolve, 1000)));

  const response = await fetch('http://localhost:3000/api/posts?limit=5', {
    method: 'GET'
  });
  return await response.json();
}

export async function removePost(id: string): Promise<void> {

  await fetch(`http://localhost:3000/api/posts/${id}`, {
    method: 'DELETE'
  });
}