import { AlertTriangle, Package } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const lowStockItems = [
  { id: 1, name: "Wireless Headphones Pro", stock: 5, threshold: 10, image: "/placeholder.svg" },
  { id: 2, name: "Premium Leather Wallet", stock: 3, threshold: 15, image: "/placeholder.svg" },
  { id: 3, name: "Smart Watch Elite", stock: 8, threshold: 20, image: "/placeholder.svg" },
  { id: 4, name: "Bluetooth Speaker Mini", stock: 2, threshold: 10, image: "/placeholder.svg" },
];

export function LowStockAlerts() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-amber-500" />
          Low Stock Alerts
        </CardTitle>
        <Badge variant="destructive">{lowStockItems.length} items</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        {lowStockItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-4 p-3 rounded-lg bg-accent/50"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                <Package className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium text-sm line-clamp-1">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  {item.stock} left (min: {item.threshold})
                </p>
              </div>
            </div>
            <Button size="sm" variant="outline">
              Restock
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
