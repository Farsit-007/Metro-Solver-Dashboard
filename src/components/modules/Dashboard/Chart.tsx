/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { ProgressCard } from "./ProgressCard";

const chartData = {
  "Job Openings": {
    Monthly: [
      { month: "Jan", value: 20 },
      { month: "Feb", value: 32 },
      { month: "Mar", value: 28 },
      { month: "Apr", value: 45 },
      { month: "May", value: 68 },
      { month: "Jun", value: 67 },
      { month: "Jul", value: 65 },
      { month: "Aug", value: 78 },
      { month: "Sep", value: 82 },
      { month: "Oct", value: 88 },
      { month: "Nov", value: 85 },
      { month: "Dec", value: 92 },
    ],
    Weekly: [
      { day: "Sun", value: 5 },
      { day: "Mon", value: 15 },
      { day: "Tue", value: 12 },
      { day: "Wed", value: 20 },
      { day: "Thu", value: 18 },
      { day: "Fri", value: 22 },
      { day: "Sat", value: 16 },
    ],
    Yearly: Array.from({ length: 10 }, (_, i) => ({
      year: `${2024 - i}`, // last 10 years
      value: Math.floor(Math.random() * 1000),
    })).reverse(),
  },
  "New Hires": {
    Monthly: [
      { month: "Jan", value: 5 },
      { month: "Feb", value: 8 },
      { month: "Mar", value: 6 },
      { month: "Apr", value: 10 },
      { month: "May", value: 12 },
      { month: "Jun", value: 9 },
      { month: "Jul", value: 11 },
      { month: "Aug", value: 13 },
      { month: "Sep", value: 10 },
      { month: "Oct", value: 12 },
      { month: "Nov", value: 14 },
      { month: "Dec", value: 15 },
    ],
    Weekly: [
      { day: "Sun", value: 1 },
      { day: "Mon", value: 2 },
      { day: "Tue", value: 3 },
      { day: "Wed", value: 2 },
      { day: "Thu", value: 1 },
      { day: "Fri", value: 2 },
      { day: "Sat", value: 3 },
    ],
    Yearly: Array.from({ length: 10 }, (_, i) => ({
      year: `${2024 - i}`,
      value: Math.floor(Math.random() * 100),
    })).reverse(),
  },
  "Applications Received": {
    Monthly: [
      { month: "Jan", value: 50 },
      { month: "Feb", value: 65 },
      { month: "Mar", value: 80 },
      { month: "Apr", value: 90 },
      { month: "May", value: 95 },
      { month: "Jun", value: 100 },
      { month: "Jul", value: 110 },
      { month: "Aug", value: 120 },
      { month: "Sep", value: 130 },
      { month: "Oct", value: 140 },
      { month: "Nov", value: 150 },
      { month: "Dec", value: 160 },
    ],
    Weekly: [
      { day: "Sun", value: 10 },
      { day: "Mon", value: 15 },
      { day: "Tue", value: 12 },
      { day: "Wed", value: 20 },
      { day: "Thu", value: 18 },
      { day: "Fri", value: 22 },
      { day: "Sat", value: 16 },
    ],
    Yearly: Array.from({ length: 10 }, (_, i) => ({
      year: `${2024 - i}`,
      value: Math.floor(Math.random() * 1000),
    })).reverse(),
  },
};

const salesProgress = {
  title: "Total Sales",
  value: 456780,
  percentage: 80,
  currency: "£",
  growth: "+15.3% ",
};



const Chart = () => {
  const [dataset, setDataset] = useState<
    "Job Openings" | "New Hires" | "Applications Received"
  >("Job Openings");
  const [timeRange, setTimeRange] = useState<"Monthly" | "Weekly" | "Yearly">(
    "Monthly"
  );

  const data = chartData[dataset][timeRange];
  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl font-semibold">
                Recruitment & Employee Engagement
              </CardTitle>
              <Button className="bg-[#320D47] text-white rounded-full px-6">
                View Details
              </Button>
            </div>
          </CardHeader>

          <Card className="shadow-sm">
            <CardContent>
              <div className="flex items-center justify-between mb-6 gap-3">
                {/* Dataset Selector */}
                <Select
                  value={dataset}
                  onValueChange={(val) => setDataset(val as any)}
                >
                  <SelectTrigger className="flex items-center gap-2 px-4 py-2 bg-[#320D47] text-white rounded-full text-sm font-medium">
                    <SelectValue placeholder="Select Dataset" />
                  </SelectTrigger>
                  <SelectContent align="start">
                    <SelectItem value="Job Openings">Job Openings</SelectItem>
                    <SelectItem value="New Hires">New Hires</SelectItem>
                    <SelectItem value="Applications Received">
                      Applications Received
                    </SelectItem>
                  </SelectContent>
                </Select>

                {/* Time Range Selector */}
                <Select
                  value={timeRange}
                  onValueChange={(val) => setTimeRange(val as any)}
                >
                  <SelectTrigger className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-sm font-medium rounded-full">
                    <SelectValue placeholder="Select Time Range" />
                  </SelectTrigger>
                  <SelectContent align="start">
                    <SelectItem value="Monthly">Monthly</SelectItem>
                    <SelectItem value="Weekly">Weekly</SelectItem>
                    <SelectItem value="Yearly">Yearly</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <CartesianGrid
                      strokeDasharray="0"
                      stroke="#f0f0f0"
                      vertical={false}
                    />
                    <XAxis
                      dataKey={
                        timeRange === "Monthly"
                          ? "month"
                          : timeRange === "Weekly"
                          ? "day"
                          : "year"
                      }
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#666", fontSize: 12 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#666", fontSize: 12 }}
                    />
                    <Tooltip
                      formatter={(value: number) => [value, dataset]} 
                      labelFormatter={(label: string) => {
                        if (timeRange === "Monthly") return `Month: ${label}`;
                        if (timeRange === "Weekly") return `Day: ${label}`;
                        if (timeRange === "Yearly") return `Year: ${label}`;
                        return label;
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#6B46C1"
                      strokeWidth={3}
                      dot={false}
                      activeDot={{ r: 6, fill: "#6B46C1", strokeWidth: 0 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-5">
          <CardHeader className="">
            <h2 className="text-2xl font-semibold ">
              Financial & Sales Statistic
            </h2>
          </CardHeader>

          <div className="grid grid-cols-2 gap-4">
            <Card className="shadow-sm">
              <CardHeader className="pb-2 px-6">
                <CardDescription className="text-gray-500 text-sm">
                  Total Earning
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">£8593.65</p>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader className="pb-2 px-6">
                <CardDescription className="text-gray-500 text-sm">
                  Total Expenses
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">£3570.50</p>
              </CardContent>
            </Card>
          </div>
          <ProgressCard data={salesProgress} />
        </div>
      </div>
    </div>
  );
};

export default Chart;
