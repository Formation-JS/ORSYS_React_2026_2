
export type StatsPosts = {
  count: number,
  lastCreatedAt: string,
  lastUpdatedAt: string | null;
};

export type StatsAuthors = {
  count: number,
  averagePosts: number,
  mostProlific: {
    name: string,
    postCount: number;
  };
};