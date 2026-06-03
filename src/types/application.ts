export type Category = {
  id: string | number;
  name: string;
  slug?: string;
};

export type Review = {
  id: string | number;
  comment?: string;
  rating?: number;
  user?: UserSummary;
  created_at?: string;
};

export type UserSummary = {
  id?: string | number;
  name?: string;
  username?: string;
  email?: string;
  avatar?: string;
  image?: string;
};

export type Application = {
  id: string | number;
  name: string;
  title?: string;
  description: string;
  image?: string;
  logo?: string;
  icon?: string;
  categories?: Category[];
  category?: Category | string;
  tags?: Category[];
  likes_count?: number;
  likes?: number;
  votes_count?: number;
  reviews_count?: number;
  comments_count?: number;
  reviews?: Review[];
  users?: UserSummary[];
  created_at?: string;
  updated_at?: string;
  is_liked?: boolean;
  liked?: boolean;
  featured?: boolean;
};

export type ApplicationSort = "featured" | "recent" | "votes";

export type ApplicationsParams = {
  search?: string;
  sort?: ApplicationSort;
  page?: number;
  signal?: AbortSignal;
};

export type PaginatedResponse<T> = {
  count?: number;
  next?: string | null;
  previous?: string | null;
  results: T[];
};

export type ApplicationPayload = {
  name: string;
  description: string;
  image?: string;
  logo?: string;
  icon?: string;
  category?: string | number;
  categories?: Array<string | number>;
};

export type ReviewPayload = {
  application: string | number;
  comment?: string;
  rating?: number;
};

export type CategoryPayload = {
  name: string;
  slug?: string;
};
