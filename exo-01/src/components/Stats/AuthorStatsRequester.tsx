import { ErrorBoundary } from 'react-error-boundary';
import { getOrCreateCache } from '../../utils/request-cache';
import { Suspense, use } from 'react';
import type { StatsAuthors } from '../../@types/stats';
import { getStatsAuthor } from '../../queries/stats.query';


export default function AuthorStatsRequester() {

  const promise = getOrCreateCache('stats/authors', () => getStatsAuthor());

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