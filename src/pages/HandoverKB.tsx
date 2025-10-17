import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Handshake } from "lucide-react";

export default function HandoverKB() {
  return (
    <MainLayout>
      <div className="p-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Handshake className="w-5 h-5" />
              Handover & Knowledge Base
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Final deliverables, tutorials, governance docs, and renewal workflows.
            </p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}