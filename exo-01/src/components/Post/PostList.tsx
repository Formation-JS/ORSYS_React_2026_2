import type { Post } from '../../@types/post';

type PostListProps = {
  posts?: Post[];
  onPostDelete?: (id: string) => void;
};
export default function PostList({ posts = [], onPostDelete = () => {} }: PostListProps) {
  return (
    <>
      <h2>Liste des postes</h2>
      {posts.map(post => (
        <PostListItem key={post.id} {...post} onDelete={onPostDelete} />
      ))}
    </>
  )
}

type PostListItemProps = Post & { onDelete: (id: string) => void };
function PostListItem({ id, title, author, createdAt, updatedAt, tags, onDelete }: PostListItemProps) {
  
  const displayDate = new Date(updatedAt ?? createdAt).toLocaleString('fr-fr');
  const handleDelt = () => {
    onDelete(id);
  };

  return (
    <article>
      <p>{title}</p>
      <p>Par {author} le {displayDate}.</p>
      <p>Tags : {tags.join(', ') || 'N/A'}</p>
      <button onClick={handleDelt}>Supprimer</button>
    </article>
  )
}