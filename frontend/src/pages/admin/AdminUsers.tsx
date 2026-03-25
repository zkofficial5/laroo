import { useState } from "react";
import {
  Search,
  MoreHorizontal,
  Shield,
  User,
  Store,
  Download,
  Ban,
  CheckCircle,
} from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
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
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const mockUsers = [
  {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    role: "customer",
    status: "active",
    joinDate: "2024-01-15",
  },
  {
    id: 2,
    name: "Emily Davis",
    email: "emily@example.com",
    role: "vendor",
    status: "active",
    joinDate: "2024-01-10",
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael@example.com",
    role: "admin",
    status: "active",
    joinDate: "2024-01-01",
  },
  {
    id: 4,
    name: "Sarah Wilson",
    email: "sarah@example.com",
    role: "customer",
    status: "banned",
    joinDate: "2024-01-20",
  },
  {
    id: 5,
    name: "David Lee",
    email: "david@example.com",
    role: "vendor",
    status: "active",
    joinDate: "2024-01-18",
  },
];

const roleStyles: Record<string, { bg: string; icon: React.ElementType }> = {
  customer: { bg: "bg-blue-500/10 text-blue-500 border-blue-500/20", icon: User },
  vendor: { bg: "bg-purple-500/10 text-purple-500 border-purple-500/20", icon: Store },
  admin: { bg: "bg-primary/10 text-primary border-primary/20", icon: Shield },
};

const statusStyles: Record<string, string> = {
  active: "bg-green-500/10 text-green-500 border-green-500/20",
  banned: "bg-red-500/10 text-red-500 border-red-500/20",
};

export default function AdminUsers() {
  const [users, setUsers] = useState(mockUsers);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const toggleUserStatus = (userId: number) => {
    setUsers(
      users.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === "active" ? "banned" : "active" }
          : u
      )
    );
  };

  const changeUserRole = (userId: number, newRole: string) => {
    setUsers(users.map((u) => (u.id === userId ? { ...u, role: newRole } : u)));
  };

  return (
    <AdminLayout title="Users" subtitle="Manage user accounts and permissions">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search users..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={roleFilter} onValueChange={setRoleFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="customer">Customer</SelectItem>
            <SelectItem value="vendor">Vendor</SelectItem>
            <SelectItem value="admin">Admin</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Users Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead className="hidden md:table-cell">Join Date</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => {
                  const RoleIcon = roleStyles[user.role].icon;
                  return (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>
                              {user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-muted-foreground">
                        {user.joinDate}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={roleStyles[user.role].bg}
                        >
                          <RoleIcon className="h-3 w-3 mr-1" />
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={statusStyles[user.status]}
                        >
                          {user.status}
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
                            <DropdownMenuItem
                              onClick={() => changeUserRole(user.id, "customer")}
                            >
                              <User className="h-4 w-4 mr-2" />
                              Set as Customer
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => changeUserRole(user.id, "vendor")}
                            >
                              <Store className="h-4 w-4 mr-2" />
                              Set as Vendor
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => changeUserRole(user.id, "admin")}
                            >
                              <Shield className="h-4 w-4 mr-2" />
                              Set as Admin
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              onClick={() => toggleUserStatus(user.id)}
                              className={
                                user.status === "active"
                                  ? "text-destructive"
                                  : "text-green-500"
                              }
                            >
                              {user.status === "active" ? (
                                <>
                                  <Ban className="h-4 w-4 mr-2" />
                                  Ban User
                                </>
                              ) : (
                                <>
                                  <CheckCircle className="h-4 w-4 mr-2" />
                                  Unban User
                                </>
                              )}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </AdminLayout>
  );
}
