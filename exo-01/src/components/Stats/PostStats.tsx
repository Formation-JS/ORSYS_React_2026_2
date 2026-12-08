import { ErrorBoundary } from 'react-error-boundary';
import { getStatsPosts } from '../../queries/post.query';
import { getOrCreateCache } from '../../utils/request-cache';
import { Suspense, use } from 'react';
import type { StatsPosts } from '../../@types/stats';


export default function PostStatsRequester() {

  const promise = getOrCreateCache('stats/posts', () => {
    return getStatsPosts();
  });

  return (
    <ErrorBoundary fallback={<p>Erreur lors du chargement...</p>}>
      <Suspense fallback={<p>Chargement...</p>}>
        <PostStatsRequesterInner promise={promise} />
      </Suspense>
    </ErrorBoundary>
  );

}

function PostStatsRequesterInner({ promise }: { promise: Promise<StatsPosts>; }) {
  const data = use(promise);

  return (
    <div>
      <p>Nombre de posts : {data.count}</p>
      <p>Dernier ajout : {new Date(data.lastCreatedAt).toLocaleString('fr-be')}</p>
      <p>Dernier mise à jour : {
        data.lastUpdatedAt ? new Date(data.lastUpdatedAt).toLocaleString('fr-be') : 'N/A'
      }</p>
    </div>
  );
}