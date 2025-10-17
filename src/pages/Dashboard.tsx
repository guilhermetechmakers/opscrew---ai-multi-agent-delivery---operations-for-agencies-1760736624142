import { motion } from "motion/react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  FileText,
  CheckCircle,
  AlertCircle,
  Plus,
  ArrowRight,
  MessageSquare,
  Rocket,
  Code,
} from "lucide-react";

const overviewCards = [
  {
    title: "Active Projects",
    value: "12",
    change: "+2",
    changeType: "positive" as const,
    icon: BarChart3,
    color: "text-blue-400",
  },
  {
    title: "Pending Proposals",
    value: "8",
    change: "-1",
    changeType: "negative" as const,
    icon: FileText,
    color: "text-yellow-400",
  },
  {
    title: "Open Tickets",
    value: "24",
    change: "+5",
    changeType: "positive" as const,
    icon: AlertCircle,
    color: "text-red-400",
  },
  {
    title: "SLA Health",
    value: "98%",
    change: "+2%",
    changeType: "positive" as const,
    icon: CheckCircle,
    color: "text-green-400",
  },
];

const recentProjects = [
  {
    id: 1,
    name: "E-commerce Platform",
    client: "TechStart Inc.",
    status: "In Progress",
    progress: 75,
    deadline: "2024-02-15",
    priority: "high" as const,
  },
  {
    id: 2,
    name: "Mobile App Redesign",
    client: "Creative Co.",
    status: "Review",
    progress: 90,
    deadline: "2024-02-10",
    priority: "medium" as const,
  },
  {
    id: 3,
    name: "API Integration",
    client: "DataFlow Ltd.",
    status: "Planning",
    progress: 25,
    deadline: "2024-03-01",
    priority: "low" as const,
  },
];

const agentActivities = [
  {
    id: 1,
    agent: "Intake Agent",
    action: "Generated proposal for TechStart Inc.",
    confidence: 95,
    timestamp: "2 minutes ago",
    icon: MessageSquare,
  },
  {
    id: 2,
    agent: "PM Agent",
    action: "Created 15 tasks for E-commerce Platform",
    confidence: 88,
    timestamp: "15 minutes ago",
    icon: BarChart3,
  },
  {
    id: 3,
    agent: "Research Agent",
    action: "Generated API documentation",
    confidence: 92,
    timestamp: "1 hour ago",
    icon: Code,
  },
  {
    id: 4,
    agent: "Launch Agent",
    action: "Completed deployment for Mobile App",
    confidence: 98,
    timestamp: "2 hours ago",
    icon: Rocket,
  },
];

const quickActions = [
  {
    title: "Start New Project",
    description: "Begin a new client project",
    icon: Plus,
    color: "bg-primary",
  },
  {
    title: "Intake Chat",
    description: "Qualify a new lead",
    icon: MessageSquare,
    color: "bg-blue-500",
  },
  {
    title: "Generate Proposal",
    description: "Create a new proposal",
    icon: FileText,
    color: "bg-green-500",
  },
  {
    title: "Launch Project",
    description: "Deploy a completed project",
    icon: Rocket,
    color: "bg-purple-500",
  },
];

export default function Dashboard() {
  return (
    <MainLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your projects.
          </p>
        </motion.div>

        {/* Overview Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {overviewCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 + index * 0.1 }}
              whileHover={{ y: -2 }}
            >
              <Card className="hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        {card.title}
                      </p>
                      <p className="text-2xl font-bold text-foreground">
                        {card.value}
                      </p>
                    </div>
                    <div className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center ${card.color}`}>
                      <card.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex items-center mt-4">
                    {card.changeType === "positive" ? (
                      <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-400 mr-1" />
                    )}
                    <span className={`text-sm font-medium ${
                      card.changeType === "positive" ? "text-green-400" : "text-red-400"
                    }`}>
                      {card.change}
                    </span>
                    <span className="text-sm text-muted-foreground ml-1">
                      from last week
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Projects */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Projects</CardTitle>
                <Button variant="outline" size="sm">
                  View All
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                    className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-foreground">
                          {project.name}
                        </h3>
                        <Badge
                          variant={
                            project.priority === "high"
                              ? "destructive"
                              : project.priority === "medium"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {project.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {project.client}
                      </p>
                      <div className="flex items-center gap-4">
                        <div className="flex-1">
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-muted-foreground">Progress</span>
                            <span className="text-foreground font-medium">
                              {project.progress}%
                            </span>
                          </div>
                          <Progress value={project.progress} className="h-2" />
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Due {project.deadline}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Agent Activity Feed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Agent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {agentActivities.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors"
                  >
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <activity.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-foreground">
                          {activity.agent}
                        </span>
                        <Badge variant="secondary" className="text-xs">
                          {activity.confidence}%
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {activity.action}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {activity.timestamp}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickActions.map((action, index) => (
                  <motion.div
                    key={action.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                    whileHover={{ y: -2 }}
                  >
                    <Button
                      variant="outline"
                      className="w-full h-24 flex flex-col items-center justify-center gap-2 hover:bg-secondary/50 transition-colors"
                    >
                      <div className={`w-10 h-10 rounded-lg ${action.color} flex items-center justify-center`}>
                        <action.icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-center">
                        <div className="font-medium text-sm">{action.title}</div>
                        <div className="text-xs text-muted-foreground">
                          {action.description}
                        </div>
                      </div>
                    </Button>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </MainLayout>
  );
}