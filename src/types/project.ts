export interface Project {
  id: string;
  name: string;
  description: string;
  client: string;
  status: 'planning' | 'in-progress' | 'review' | 'completed' | 'on-hold';
  priority: 'low' | 'medium' | 'high';
  progress: number;
  deadline: string;
  created_at: string;
  updated_at: string;
  user_id: string;
}

export interface CreateProjectInput {
  name: string;
  description: string;
  client: string;
  priority: 'low' | 'medium' | 'high';
  deadline: string;
}

export interface UpdateProjectInput {
  id: string;
  name?: string;
  description?: string;
  client?: string;
  status?: 'planning' | 'in-progress' | 'review' | 'completed' | 'on-hold';
  priority?: 'low' | 'medium' | 'high';
  progress?: number;
  deadline?: string;
}

export interface ProjectStats {
  total: number;
  active: number;
  completed: number;
  overdue: number;
}