export interface AgentActivity {
  id: string;
  agent_name: string;
  action: string;
  confidence: number;
  project_id?: string;
  timestamp: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface AgentConfig {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  confidence_threshold: number;
  auto_approve: boolean;
  created_at: string;
  updated_at: string;
}

export interface AgentStats {
  total_actions: number;
  success_rate: number;
  average_confidence: number;
  pending_approvals: number;
}