import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const dailyData = [
  { name: "Mon", sales: 4000, orders: 24 },
  { name: "Tue", sales: 3000, orders: 18 },
  { name: "Wed", sales: 5000, orders: 32 },
  { name: "Thu", sales: 4500, orders: 28 },
  { name: "Fri", sales: 6000, orders: 40 },
  { name: "Sat", sales: 5500, orders: 35 },
  { name: "Sun", sales: 4800, orders: 30 },
];

const weeklyData = [
  { name: "Week 1", sales: 28000, orders: 180 },
  { name: "Week 2", sales: 32000, orders: 210 },
  { name: "Week 3", sales: 35000, orders: 230 },
  { name: "Week 4", sales: 41000, orders: 270 },
];

const monthlyData = [
  { name: "Jan", sales: 120000, orders: 800 },
  { name: "Feb", sales: 135000, orders: 890 },
  { name: "Mar", sales: 148000, orders: 970 },
  { name: "Apr", sales: 162000, orders: 1050 },
  { name: "May", sales: 178000, orders: 1150 },
  { name: "Jun", sales: 195000, orders: 1280 },
];

type Period = "daily" | "weekly" | "monthly";
type ChartType = "line" | "bar";

export function SalesChart() {
  const [period, setPeriod] = useState<Period>("daily");
  const [chartType, setChartType] = useState<ChartType>("line");

  const data = {
    daily: dailyData,
    weekly: weeklyData,
    monthly: monthlyData,
  }[period];

  return (
    <Card className="col-span-full lg:col-span-2">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <CardTitle>Sales Overview</CardTitle>
        <div className="flex flex-wrap gap-2">
          <div className="flex rounded-lg border border-border overflow-hidden">
            {(["daily", "weekly", "monthly"] as Period[]).map((p) => (
              <Button
                key={p}
                variant="ghost"
                size="sm"
                className={cn(
                  "rounded-none capitalize",
                  period === p && "bg-primary text-primary-foreground"
                )}
                onClick={() => setPeriod(p)}
              >
                {p}
              </Button>
            ))}
          </div>
          <div className="flex rounded-lg border border-border overflow-hidden">
            {(["line", "bar"] as ChartType[]).map((t) => (
              <Button
                key={t}
                variant="ghost"
                size="sm"
                className={cn(
                  "rounded-none capitalize",
                  chartType === t && "bg-primary text-primary-foreground"
                )}
                onClick={() => setChartType(t)}
              >
                {t}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === "line" ? (
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis
                  dataKey="name"
                  className="text-xs fill-muted-foreground"
                />
                <YAxis className="text-xs fill-muted-foreground" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--primary))", strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: "hsl(var(--primary))" }}
                />
              </LineChart>
            ) : (
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis
                  dataKey="name"
                  className="text-xs fill-muted-foreground"
                />
                <YAxis className="text-xs fill-muted-foreground" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar
                  dataKey="sales"
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
