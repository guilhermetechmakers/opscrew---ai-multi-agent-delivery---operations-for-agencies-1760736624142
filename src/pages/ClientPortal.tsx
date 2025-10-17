import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";

export default function ClientPortal() {
  return (
    <div className="min-h-screen bg-background p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Client Portal
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Client-facing view of project status, deliverables, and communications.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}