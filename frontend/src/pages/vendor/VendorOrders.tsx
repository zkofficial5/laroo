import { useState } from "react";
import {
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Truck,
  Printer,
  Download,
  CheckCircle,
  XCircle,
  Package,
  Clock,
} from "lucide-react";
import { VendorLayout } from "@/components/vendor/VendorLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const mockOrders = [
  {
    id: "ORD-7845",
    customer: "John Smith",
    email: "john@example.com",
    date: "2024-01-15",
    items: 3,
    total: 389.97,
    paymentStatus: "paid",
    orderStatus: "pending",
    products: [
      { name: "Wireless Headphones", qty: 1, price: 129.99 },
      { name: "Smart Watch Elite", qty: 1, price: 199.99 },
      { name: "Phone Case", qty: 1, price: 29.99 },
    ],
    shippingAddress: "123 Main St, New York, NY 10001",
    trackingNumber: "",
  },
  {
    id: "ORD-7844",
    customer: "Emily Davis",
    email: "emily@example.com",
    date: "2024-01-14",
    items: 1,
    total: 299.99,
    paymentStatus: "paid",
    orderStatus: "processing",
    products: [{ name: "Smart Watch Elite", qty: 1, price: 299.99 }],
    shippingAddress: "456 Oak Ave, Los Angeles, CA 90001",
    trackingNumber: "TRK123456789",
  },
  {
    id: "ORD-7843",
    customer: "Michael Brown",
    email: "michael@example.com",
    date: "2024-01-13",
    items: 2,
    total: 189.99,
    paymentStatus: "paid",
    orderStatus: "shipped",
    products: [
      { name: "Leather Bag Premium", qty: 1, price: 159.99 },
      { name: "Wallet", qty: 1, price: 29.99 },
    ],
    shippingAddress: "789 Pine Rd, Chicago, IL 60601",
    trackingNumber: "TRK987654321",
  },
  {
    id: "ORD-7842",
    customer: "Sarah Wilson",
    email: "sarah@example.com",
    date: "2024-01-12",
    items: 1,
    total: 79.99,
    paymentStatus: "paid",
    orderStatus: "delivered",
    products: [{ name: "Bluetooth Speaker", qty: 1, price: 79.99 }],
    shippingAddress: "321 Elm St, Houston, TX 77001",
    trackingNumber: "TRK456789123",
  },
  {
    id: "ORD-7841",
    customer: "David Lee",
    email: "david@example.com",
    date: "2024-01-11",
    items: 1,
    total: 159.99,
    paymentStatus: "refunded",
    orderStatus: "cancelled",
    products: [{ name: "Premium Sunglasses", qty: 1, price: 159.99 }],
    shippingAddress: "654 Maple Dr, Phoenix, AZ 85001",
    trackingNumber: "",
  },
];

const statusStyles: Record<string, string> = {
  pending: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  processing: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  shipped: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  delivered: "bg-green-500/10 text-green-500 border-green-500/20",
  cancelled: "bg-red-500/10 text-red-500 border-red-500/20",
};

const paymentStyles: Record<string, string> = {
  paid: "bg-green-500/10 text-green-500 border-green-500/20",
  pending: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  refunded: "bg-red-500/10 text-red-500 border-red-500/20",
};

const statusSteps = ["pending", "processing", "shipped", "delivered"];

export default function VendorOrders() {
  const [orders, setOrders] = useState(mockOrders);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<typeof mockOrders[0] | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState("");

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || order.orderStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders(
      orders.map((o) =>
        o.id === orderId ? { ...o, orderStatus: newStatus } : o
      )
    );
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, orderStatus: newStatus });
    }
  };

  const openDetails = (order: typeof mockOrders[0]) => {
    setSelectedOrder(order);
    setTrackingNumber(order.trackingNumber);
    setDetailsOpen(true);
  };

  const getStatusStep = (status: string) => {
    const index = statusSteps.indexOf(status);
    return index === -1 ? 0 : index;
  };

  return (
    <VendorLayout title="Orders" subtitle="Manage and track your orders">
      {/* Filters */}
      <div className="flex flex-col gap-4 mb-6">
        <Tabs value={statusFilter} onValueChange={setStatusFilter}>
          <TabsList className="flex-wrap h-auto">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="processing">Processing</TabsTrigger>
            <TabsTrigger value="shipped">Shipped</TabsTrigger>
            <TabsTrigger value="delivered">Delivered</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by order ID or customer..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Export as CSV</DropdownMenuItem>
              <DropdownMenuItem>Export as PDF</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Orders Table - Desktop */}
      <Card className="hidden md:block">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {order.date}
                  </TableCell>
                  <TableCell>{order.items}</TableCell>
                  <TableCell className="font-semibold">
                    ${order.total.toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={paymentStyles[order.paymentStatus]}
                    >
                      {order.paymentStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={statusStyles[order.orderStatus]}
                    >
                      {order.orderStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openDetails(order)}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Printer className="h-4 w-4 mr-2" />
                          Print Invoice
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() =>
                            updateOrderStatus(order.id, "processing")
                          }
                        >
                          <Package className="h-4 w-4 mr-2" />
                          Mark as Processing
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => updateOrderStatus(order.id, "shipped")}
                        >
                          <Truck className="h-4 w-4 mr-2" />
                          Mark as Shipped
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() =>
                            updateOrderStatus(order.id, "delivered")
                          }
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Mark as Delivered
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() =>
                            updateOrderStatus(order.id, "cancelled")
                          }
                        >
                          <XCircle className="h-4 w-4 mr-2" />
                          Cancel Order
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Orders Cards - Mobile */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {filteredOrders.map((order) => (
          <Card key={order.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="font-semibold">{order.id}</p>
                  <p className="text-sm text-muted-foreground">{order.customer}</p>
                </div>
                <Badge variant="outline" className={statusStyles[order.orderStatus]}>
                  {order.orderStatus}
                </Badge>
              </div>
              <div className="flex justify-between items-center text-sm mb-3">
                <span className="text-muted-foreground">{order.date}</span>
                <span className="font-bold">${order.total.toFixed(2)}</span>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => openDetails(order)}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Details
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => updateOrderStatus(order.id, "processing")}
                    >
                      Mark as Processing
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => updateOrderStatus(order.id, "shipped")}
                    >
                      Mark as Shipped
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => updateOrderStatus(order.id, "delivered")}
                    >
                      Mark as Delivered
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Order Details Dialog */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Order {selectedOrder?.id}</DialogTitle>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-6">
              {/* Status Timeline */}
              <div className="py-4">
                <div className="flex justify-between relative">
                  <div className="absolute top-4 left-0 right-0 h-0.5 bg-border" />
                  {statusSteps.map((step, index) => {
                    const currentStep = getStatusStep(selectedOrder.orderStatus);
                    const isCompleted = index <= currentStep;
                    const isCancelled = selectedOrder.orderStatus === "cancelled";
                    
                    return (
                      <div
                        key={step}
                        className="flex flex-col items-center relative z-10"
                      >
                        <div
                          className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center border-2",
                            isCancelled
                              ? "border-destructive bg-destructive/10"
                              : isCompleted
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-muted bg-background"
                          )}
                        >
                          {isCancelled && index === 0 ? (
                            <XCircle className="h-4 w-4 text-destructive" />
                          ) : isCompleted ? (
                            <CheckCircle className="h-4 w-4" />
                          ) : (
                            <Clock className="h-4 w-4 text-muted-foreground" />
                          )}
                        </div>
                        <span className="text-xs mt-2 capitalize text-muted-foreground">
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <Separator />

              {/* Customer Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Customer</Label>
                  <p className="font-medium">{selectedOrder.customer}</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedOrder.email}
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Shipping Address</Label>
                  <p className="text-sm">{selectedOrder.shippingAddress}</p>
                </div>
              </div>

              <Separator />

              {/* Products */}
              <div>
                <Label className="text-muted-foreground mb-3 block">
                  Order Items
                </Label>
                <div className="space-y-3">
                  {selectedOrder.products.map((product, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center p-3 bg-accent/50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Qty: {product.qty}
                        </p>
                      </div>
                      <p className="font-semibold">${product.price.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-4 pt-4 border-t">
                  <span className="font-semibold">Total</span>
                  <span className="font-bold text-lg">
                    ${selectedOrder.total.toFixed(2)}
                  </span>
                </div>
              </div>

              <Separator />

              {/* Update Status */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Update Status</Label>
                  <Select
                    value={selectedOrder.orderStatus}
                    onValueChange={(value) =>
                      updateOrderStatus(selectedOrder.id, value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="processing">Processing</SelectItem>
                      <SelectItem value="shipped">Shipped</SelectItem>
                      <SelectItem value="delivered">Delivered</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tracking Number</Label>
                  <Input
                    placeholder="Enter tracking number"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1">
                  <Printer className="h-4 w-4 mr-2" />
                  Print Invoice
                </Button>
                <Button className="flex-1 bg-gradient-coral hover:opacity-90">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </VendorLayout>
  );
}
