import type { StatsAuthors } from '../@types/stats';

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