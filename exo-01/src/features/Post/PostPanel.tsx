import { useEffect, useState } from 'react';
import { getOrCreateCache, invalidateCache } from '../../utils/request-cache';
import { getAllPosts, removePost } from '../../queries/post.query';
import type { Post } from '../../@types/post';
import PostList from '../../components/Post/PostList';

// Exemple de requete avec une synchronisation par effet
export default function PostPanel() {

  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setLoading] = useState(true);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    let ignore = false;
    const request = getOrCreateCache('post/all', () => getAllPosts());

    request.then(data => {
      if (ignore) return;

      setPosts(data);
      setLoading(false);
    });

    return () => {
      ignore = true;
    };
  }, [now]);

  const handlePostDelete = async (id: string) => {
    await removePost(id);
    handleRefresh();
  };

  const handleRefresh = () => {
    invalidateCache('post/all');
    setNow(Date.now());
    setLoading(true);
  }

  return (
    <>
      <button onClick={handleRefresh}>Refresh</button>
      {isLoading ? (
        <p>Chargement de la liste...</p>
      ) : (
        <PostList posts={posts} onPostDelete={handlePostDelete} />
      )}
    </>
  );
}