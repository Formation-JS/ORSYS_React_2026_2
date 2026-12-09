import { ErrorBoundary } from 'react-error-boundary';
import { Suspense, use } from 'react';
import type { StatsAuthors } from '../../@types/stats';
import { getStatsAuthor } from '../../queries/stats.query';

const cache = new Map();

export default function AuthorStatsRequester() {

  let promise = cache.get('stats/authors');
  if (promise === undefined) {
    promise = getStatsAuthor();
    cache.set('stats/authors', promise);
  }

  return (
    <ErrorBoundary fallback={<p>Erreur lors du chargement...</p>}>
      <Suspense fallback={<p>Chargement...</p>}>
        <AuthorStatsRequesterInner promise={promise} />
      </Suspense>
    </ErrorBoundary>
  );
}

function AuthorStatsRequesterInner({ promise }: { promise: Promise<StatsAuthors>; }) {
  const data = use(promise);

  return (
    <div>
      <p>Nombre d'auteur : {data.count}</p>
      <p>Nombre de posts moyen : {data.averagePosts}</p>
      <p>L'auteur le plus active est {data.mostProlific.name} avec {data.mostProlific.postCount} posts</p>
    </div>
  );
}