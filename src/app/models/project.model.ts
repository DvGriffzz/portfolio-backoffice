export interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl?: string;
  link?: string;
  createdAt: string;
}

export interface ProjectRequest {
  title: string;
  description: string;
  link?: string;
}

export interface ProjectResponse {
  id: number;
  title: string;
  description: string;
  imageUrl?: string;
  link?: string;
  createdAt: string;
}