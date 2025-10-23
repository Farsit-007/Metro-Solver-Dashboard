"use client";

import {
  AlertCircle,
  CheckCircle,
  AlertTriangle,
  ChevronDown,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
const alerts = [
  {
    icon: AlertTriangle,
    title: "Budget Overrun Alert",
    description: "Marketing department exceeded monthly budget by 15%",
    status: "Critical",
    time: "2 hours ago",
    color: "text-red-600",
  },
  {
    icon: AlertCircle,
    title: "Performance Reviews Due",
    description: "5 employee performance reviews due this week",
    status: "Warning",
    time: "10 hours ago",
    color: "text-yellow-600",
  },
  {
    icon: CheckCircle,
    title: "Campaign Launch",
    description: "Q4 Marketing campaign launching tomorrow",
    status: "Approval",
    time: "1 day ago",
    color: "text-green-600",
  },
  {
    icon: AlertCircle,
    title: "High Absenteeism",
    description: "Attendance rate dropped to 85% this week",
    status: "Alert",
    time: "3 days ago",
    color: "text-orange-600",
  },
];

export function AlertsSection() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center px-6 justify-between">
        <CardTitle>Alerts & Notifications</CardTitle>
        <div className="flex items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center cursor-pointer gap-2 px-4 py-2 text-sm font-medium text-foreground bg-white border border-gray-200 rounded-full hover:bg-gray-50">
                Monthly
                <ChevronDown className="w-4 h-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Monthly</DropdownMenuItem>
              <DropdownMenuItem>Weekly</DropdownMenuItem>
              <DropdownMenuItem>Yearly</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button className="bg-[#320D47] cursor-pointer text-white rounded-full px-6">
            View Details
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alerts.map((alert, idx) => {
            const Icon = alert.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-4 p-4 border border-border rounded-lg hover:bg-slate-50 transition-colors"
              >
                <Icon className={`w-5 h-5 mt-1 flex-shrink-0 `} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-sm">{alert.title}</p>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded ${
                        alert.status === "Critical"
                          ? "bg-red-100 text-red-700"
                          : alert.status === "Warning"
                          ? "bg-yellow-100 text-yellow-700"
                          : alert.status === "Approval"
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {alert.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {alert.description}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground flex-shrink-0">
                  {alert.time}
                </p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
