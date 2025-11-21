export enum SortOption {
  SUBSCRIBERS = 'Subscribers',
  ACTIVE_USERS = 'Active Users',
  GROWTH = 'Fastest Growing'
}

export interface Subreddit {
  name: string;
  subscriberCount: number;
  activeUserCount: number;
  description: string;
  category: string;
  url: string;
}

export interface SearchState {
  query: string;
  sortBy: SortOption;
}