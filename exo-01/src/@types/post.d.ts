export type Post = {
  id: string;
  title: string;
  content: string;
  tags: string[];
  author: string;
  createdAt: string,
  updatedAt: string | null;
};

export type PostData = Omit<Post, 'id' | 'createdAt' | 'updatedAt'>;