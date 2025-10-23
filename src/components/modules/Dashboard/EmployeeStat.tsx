"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { ChevronDown } from "lucide-react";
import {
  Users,
  Briefcase,
  Clock,
  UserX,
  FileText,
  Inbox,
  Users2,
  UserCheck,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sparkline } from "./SparkLine";

const metricsData = {
  monthly: [
    {
      title: "Current Employees",
      subtitle: "Improved from last month",
      value: "6941",
      change: "+2.5%",
      changeColor: "text-emerald-600",
      icon: Users,
      data: [30, 40, 35, 50, 49, 60, 70, 91],
      sparklineColor: "text-emerald-500",
      bgColor: "bg-emerald-50",
    },
    {
      title: "New Employees",
      subtitle: "Decreased from last month",
      value: "640",
      change: "+2.5%",
      changeColor: "text-purple-600",
      icon: Briefcase,
      data: [20, 30, 25, 35, 30, 40, 50, 60],
      sparklineColor: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      title: "Present Today",
      subtitle: "Increased from last month",
      value: "580",
      change: "+5.0%",
      changeColor: "text-orange-600",
      icon: Clock,
      data: [60, 50, 55, 45, 50, 40, 35, 30],
      sparklineColor: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      title: "Absent Today",
      subtitle: "Improved from last month",
      value: "-78",
      change: "-0.8%",
      changeColor: "text-red-600",
      icon: UserX,
      data: [10, 15, 12, 18, 15, 20, 25, 30],
      sparklineColor: "text-red-500",
      bgColor: "bg-red-50",
    },
    {
      title: "New CVs",
      subtitle: "Improved from last month",
      value: "6941",
      change: "+2.5%",
      changeColor: "text-emerald-600",
      icon: FileText,
      data: [30, 40, 35, 50, 49, 60, 70, 91],
      sparklineColor: "text-emerald-500",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Intern Requests",
      subtitle: "Decreased from last month",
      value: "106",
      change: "+2.5%",
      changeColor: "text-slate-600",
      icon: Inbox,
      data: [20, 30, 25, 35, 30, 40, 50, 60],
      sparklineColor: "text-slate-400",
      bgColor: "bg-slate-50",
    },
    {
      title: "Running Interns",
      subtitle: "Increased from last month",
      value: "580",
      change: "+5.0%",
      changeColor: "text-orange-600",
      icon: Users2,
      data: [60, 50, 55, 45, 50, 40, 35, 30],
      sparklineColor: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      title: "Intern to Employee",
      subtitle: "Improved from last month",
      value: "640",
      change: "+2.5%",
      changeColor: "text-purple-600",
      icon: UserCheck,
      data: [30, 40, 35, 50, 49, 60, 70, 91],
      sparklineColor: "text-purple-500",
      bgColor: "bg-purple-50",
    },
  ],
  weekly: [
    {
      title: "Current Employees",
      subtitle: "Improved from last week",
      value: "6850",
      change: "+1.2%",
      changeColor: "text-emerald-600",
      icon: Users,
      data: [70, 75, 72, 80, 78, 85, 88, 91],
      sparklineColor: "text-emerald-500",
      bgColor: "bg-emerald-50",
    },
    {
      title: "New Employees",
      subtitle: "Decreased from last week",
      value: "125",
      change: "-1.5%",
      changeColor: "text-purple-600",
      icon: Briefcase,
      data: [50, 55, 52, 60, 58, 65, 62, 60],
      sparklineColor: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      title: "Present Today",
      subtitle: "Increased from last week",
      value: "620",
      change: "+3.2%",
      changeColor: "text-orange-600",
      icon: Clock,
      data: [85, 88, 90, 92, 95, 93, 96, 98],
      sparklineColor: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      title: "Absent Today",
      subtitle: "Improved from last week",
      value: "-45",
      change: "-2.1%",
      changeColor: "text-red-600",
      icon: UserX,
      data: [30, 28, 25, 22, 20, 18, 15, 12],
      sparklineColor: "text-red-500",
      bgColor: "bg-red-50",
    },
    {
      title: "New CVs",
      subtitle: "Improved from last week",
      value: "5200",
      change: "+4.8%",
      changeColor: "text-emerald-600",
      icon: FileText,
      data: [65, 70, 68, 75, 73, 80, 82, 85],
      sparklineColor: "text-emerald-500",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Intern Requests",
      subtitle: "Decreased from last week",
      value: "89",
      change: "-3.2%",
      changeColor: "text-slate-600",
      icon: Inbox,
      data: [45, 48, 46, 50, 48, 52, 50, 48],
      sparklineColor: "text-slate-400",
      bgColor: "bg-slate-50",
    },
    {
      title: "Running Interns",
      subtitle: "Increased from last week",
      value: "620",
      change: "+2.8%",
      changeColor: "text-orange-600",
      icon: Users2,
      data: [80, 82, 85, 88, 90, 92, 95, 98],
      sparklineColor: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      title: "Intern to Employee",
      subtitle: "Improved from last week",
      value: "720",
      change: "+5.2%",
      changeColor: "text-purple-600",
      icon: UserCheck,
      data: [60, 65, 68, 72, 75, 78, 82, 85],
      sparklineColor: "text-purple-500",
      bgColor: "bg-purple-50",
    },
  ],
  yearly: [
    {
      title: "Current Employees",
      subtitle: "Improved from last year",
      value: "7250",
      change: "+8.5%",
      changeColor: "text-emerald-600",
      icon: Users,
      data: [20, 35, 45, 55, 65, 75, 85, 91],
      sparklineColor: "text-emerald-500",
      bgColor: "bg-emerald-50",
    },
    {
      title: "New Employees",
      subtitle: "Increased from last year",
      value: "950",
      change: "+12.3%",
      changeColor: "text-purple-600",
      icon: Briefcase,
      data: [10, 25, 40, 55, 70, 80, 85, 90],
      sparklineColor: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      title: "Present Today",
      subtitle: "Increased from last year",
      value: "680",
      change: "+8.9%",
      changeColor: "text-orange-600",
      icon: Clock,
      data: [40, 50, 60, 70, 80, 85, 90, 95],
      sparklineColor: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      title: "Absent Today",
      subtitle: "Decreased from last year",
      value: "-120",
      change: "-15.2%",
      changeColor: "text-red-600",
      icon: UserX,
      data: [80, 70, 60, 50, 40, 30, 20, 10],
      sparklineColor: "text-red-500",
      bgColor: "bg-red-50",
    },
    {
      title: "New CVs",
      subtitle: "Improved from last year",
      value: "8500",
      change: "+22.5%",
      changeColor: "text-emerald-600",
      icon: FileText,
      data: [15, 30, 45, 60, 75, 85, 90, 95],
      sparklineColor: "text-emerald-500",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Intern Requests",
      subtitle: "Increased from last year",
      value: "250",
      change: "+18.7%",
      changeColor: "text-slate-600",
      icon: Inbox,
      data: [20, 35, 50, 65, 80, 90, 95, 100],
      sparklineColor: "text-slate-400",
      bgColor: "bg-slate-50",
    },
    {
      title: "Running Interns",
      subtitle: "Increased from last year",
      value: "750",
      change: "+12.1%",
      changeColor: "text-orange-600",
      icon: Users2,
      data: [30, 45, 60, 75, 85, 90, 95, 98],
      sparklineColor: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      title: "Intern to Employee",
      subtitle: "Improved from last year",
      value: "890",
      change: "+16.8%",
      changeColor: "text-purple-600",
      icon: UserCheck,
      data: [25, 40, 55, 70, 80, 85, 90, 95],
      sparklineColor: "text-purple-500",
      bgColor: "bg-purple-50",
    },
  ],
};

export function EmployeeManagement() {
  const [timePeriod, setTimePeriod] = useState<"monthly" | "weekly" | "yearly">(
    "monthly"
  );
  const metrics = metricsData[timePeriod];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">
          Employee Management
        </h2>
        <div className="flex items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center cursor-pointer gap-2 px-4 py-2 text-sm font-medium text-foreground bg-white border border-gray-200 rounded-full hover:bg-gray-50">
                {timePeriod.charAt(0).toUpperCase() + timePeriod.slice(1)}
                <ChevronDown className="w-4 h-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setTimePeriod("monthly")}>
                Monthly
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTimePeriod("weekly")}>
                Weekly
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTimePeriod("yearly")}>
                Yearly
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button className="bg-[#320D47] cursor-pointer text-white rounded-full px-6">
            View Details
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.slice(0, 4).map((metric, idx) => (
          <MetricCard key={idx} metric={metric} id={`sparkline-${idx}`} />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.slice(4, 8).map((metric, idx) => (
          <MetricCard
            key={idx + 4}
            metric={metric}
            id={`sparkline-${idx + 4}`}
          />
        ))}
      </div>
    </div>
  );
}

function MetricCard({
  metric,
  id,
}: {
  metric: (typeof metricsData.monthly)[0];
  id: string;
}) {
  const Icon = metric.icon;

  return (
    <Card className="border border-gray-200 hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between ">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-[#F7F7F7] rounded-full border p-2">
                <Icon className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {metric.title}
                </p>
                <p className="text-xs text-gray-500">{metric.subtitle}</p>
              </div>
            </div>
          </div>
          <span
            className={`text-xs font-semibold whitespace-nowrap ml-2 ${metric.changeColor}`}
          >
            {metric.change}
          </span>
        </div>

        <div className="flex items-end justify-between">
          <p className="text-3xl font-bold text-foreground">{metric.value}</p>
          <div
            className={`${metric.sparklineColor} overflow-hidden  rounded px-2 py-1`}
          >
            <Sparkline data={metric.data} id={id} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
