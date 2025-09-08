export const setToken = (token: string): void => {
  sessionStorage.setItem("token", token);
};

export const getToken = (): string | null => {
  return sessionStorage.getItem("token");
};

export const removeToken = (): void => {
  sessionStorage.removeItem("token");
};

export const isAuthenticated = (): boolean => {
  return !!getToken();
};
export const setUsername = (username: string | null): void => {
  if (username) sessionStorage.setItem("username", username);
};

export const getUsername = (): string | null => {
  return sessionStorage.getItem("username");
};

