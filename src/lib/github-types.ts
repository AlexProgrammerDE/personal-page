export interface Repository {
  saved?: true;
  name: string;
  url: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
}

export interface UserData {
  saved?: true;
  avatar: string;
  name: string;
  bio: string;
  repoCount: number;
  followers: number;
}
