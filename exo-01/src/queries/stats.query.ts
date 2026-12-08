import type { StatsAuthors, StatsPosts } from '../@types/stats';

export async function getStatsPosts() : Promise<StatsPosts> {

  // ↓ Latence pour la démo
  await (new Promise(resolve => setTimeout(resolve, 500)));

  return fetch('http://localhost:3000/api/stats/posts').then(response => {

    if(!response.ok) {
      throw new Error(`Request Error ${response.status}`)
    }

    return response.json();
  });
}

export async function getStatsAuthor() : Promise<StatsAuthors> {

  // ↓ Latence pour la démo
  await (new Promise(resolve => setTimeout(resolve, 100)));

  return fetch('http://localhost:3000/api/stats/authors').then(response => {

    if(!response.ok) {
      throw new Error(`Request Error ${response.status}`)
    }

    return response.json();
  });
}