import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard } from "lucide-react";

export default function PricingCheckout() {
  return (
    <div className="min-h-screen bg-background p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            Pricing & Checkout
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Present plans and handle payments and add-ons for OpsCrew subscriptions.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}