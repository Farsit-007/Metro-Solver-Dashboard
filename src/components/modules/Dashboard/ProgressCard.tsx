"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
export const ProgressCard = ({
  data,
}: {
  data: {
    title: string;
    value: number;
    percentage: number;
    currency: string;
    growth: string;
  };
}) => {
  return (
    <Card className="shadow-sm">
      <CardHeader className="px-6">
        <CardTitle className="text-xl font-semibold">{data.title}</CardTitle>
        <CardDescription className="text-gray-500">
          Improved from last month
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative py-12">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full relative transition-all duration-500 bg-[#320D47]`}
              style={{ width: `${data.percentage}%` }}
            >
              <span className="absolute -top-8 right-0 bg-[#4f1c92] text-white text-xs px-2 py-1 rounded-full">
                {data.percentage}%
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-6">
          <p className="text-3xl font-bold">
            {data.currency}
            {data.value.toLocaleString()}
          </p>

          <div
            className={`px-3 py-1 rounded-2xl ${
              data.growth.includes("+")
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            <span className="text-sm font-semibold">
              {data.growth} this quarter
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
