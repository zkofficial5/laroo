import { ReactNode } from "react";
import { VendorSidebar } from "./VendorSidebar";

interface VendorLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export function VendorLayout({ children, title, subtitle }: VendorLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <VendorSidebar />
      
      <main className="lg:ml-64 min-h-screen">
        <div className="p-4 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
              {title}
            </h1>
            {subtitle && (
              <p className="text-muted-foreground mt-1">{subtitle}</p>
            )}
          </div>

          {/* Content */}
          {children}
        </div>
      </main>
    </div>
  );
}
