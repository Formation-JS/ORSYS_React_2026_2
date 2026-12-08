import { Fragment, useState } from 'react';
import AuthorStatsRequester from '../../components/Stats/AuthorStatsRequester';
import PostStatsRequester from '../../components/Stats/PostStatsRequester';
import { invalidateCache } from '../../utils/request-cache';


export default function StatsPanel() {
  const [now, setNow] = useState(Date.now())

  const handleRefresh = () => {
    invalidateCache('stats/authors');
    invalidateCache('stats/posts');
    setNow(Date.now());
  }

  return (
    <>
      <button onClick={handleRefresh}>Refresh</button>
      <Fragment key={now}>
        <PostStatsRequester />
        <AuthorStatsRequester />
      </Fragment>
    </>
  );
}