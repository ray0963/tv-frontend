export type Show = {
  id: number;
  title: string;
  created_at: string;
  watched?: boolean;
  rating?: number | null;
  watched_at?: string | null;
};

export type ShowWithUserFields = Show & {
  user: string;
};

export type LoginResponse = {
  access_token: string;
  token_type: 'bearer';
  user: string;
};

export type LoginRequest = {
  username: string;
  password: string;
};

export type AddShowRequest = {
  title: string;
};

export type UpdateShowRequest = {
  title: string;
};

export type WatchShowRequest = {
  rating: 1 | 2 | 3 | 4 | 5;
};

export type ApiError = {
  detail: string;
  status_code?: number;
};
