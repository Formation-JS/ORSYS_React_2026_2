import type { PostData } from '../@types/post';

export async function addPost(data : PostData) {

  const response = await fetch('http://localhost:3000/api/posts', {
    method: 'POST',
    headers: {
      'content-type' : 'application/json'
    },
    body: JSON.stringify(data)
  });

  const result = await response.json();

  return result;
}