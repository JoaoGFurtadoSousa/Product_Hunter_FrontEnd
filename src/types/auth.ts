export type AuthUser = {
  id?: string | number;
  name?: string;
  username?: string;
  email: string;
  avatar?: string;
};

export type AuthTokens = {
  access: string;
  refresh: string;
};

export type AuthSession = {
  user?: AuthUser;
  tokens: AuthTokens;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};
