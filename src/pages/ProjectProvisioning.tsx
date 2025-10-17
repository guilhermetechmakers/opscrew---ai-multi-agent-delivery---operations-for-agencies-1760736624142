import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap } from "lucide-react";

export default function ProjectProvisioning() {
  return (
    <MainLayout>
      <div className="p-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Project Provisioning
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Provision repos, environments, and client portals with automated setup.
            </p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}