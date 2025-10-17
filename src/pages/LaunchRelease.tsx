import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Rocket } from "lucide-react";

export default function LaunchRelease() {
  return (
    <MainLayout>
      <div className="p-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Rocket className="w-5 h-5" />
              Launch & Release Coordinator
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Run QA/security checklists and coordinate deploys with automated workflows.
            </p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}