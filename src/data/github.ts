export interface GitHubLanguage {
  name: string;
  percent: number;
}

export interface GitHubRepo {
  id: string;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updated_at: string;
  html_url: string;
}

export interface GitHubProfile {
  username: string;
  totalStars: number;
  totalForks: number;
  repositories: number;
  watchers: number;
  followers: number;
  following: number;
  commits: number;
  location: string;
  email: string;
}

export const githubProfile: GitHubProfile = {
  username: "mdfahim18",
  totalStars: 2,
  totalForks: 0,
  repositories: 74,
  watchers: 2,
  followers: 29,
  following: 31,
  commits: 289,
  location: "Sylhet, Bangladesh",
  email: "mahmudulaminfahim@gmail.com",
};

export const githubLanguages: GitHubLanguage[] = [
  { name: "CSS", percent: 29 },
  { name: "JavaScript", percent: 25 },
  { name: "TypeScript", percent: 23 },
  { name: "HTML", percent: 22 },
  { name: "PHP", percent: 1 },
  { name: "SCSS", percent: 1 },
];

export const githubRepos: GitHubRepo[] = [];
