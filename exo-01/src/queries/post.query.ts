import type { PostData } from '../@types/post';
import type { StatsPosts } from '../@types/stats';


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

export async function getStatsPosts() : Promise<StatsPosts> {

  return fetch('http://localhost:3000/api/stats/posts').then(response => {

    if(!response.ok) {
      throw new Error(`Request Error ${response.status}`)
    }

    return response.json();
  })
}