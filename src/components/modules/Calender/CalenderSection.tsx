/* eslint-disable prefer-const */
"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  Upload,
} from "lucide-react";
import MeetingCard from "./MeetCard";
import TaskModal from "./TaskForm";
import MeetingScheduleModal from "./ScheduleForm";

type Event = {
  name: string;
  title: string;
  time: string;
  platform: string;
  hostImg: string;
  members: string[];
  extraCount: number;
  borderColor: string;
};

type Day = {
  label: string;
  events: Event[];
};

const meetings: Day[] = [
  {
    label: "Wed 06",
    events: [
      {
        name: "Tahsan Khan",
        title: "Project Review Meeting",
        time: "5:30 AM - 07:00 AM",
        platform: "Zoom",
        hostImg: "/Avatar.png",
        members: ["/Avatar.png", "/Avatar.png", "/Avatar.png"],
        extraCount: 10,
        borderColor: "border-orange-400",
      },
      {
        name: "Team Sync",
        title: "Daily Standup Discussion",
        time: "9:30 AM - 10:30 AM",
        platform: "Zoom",
        hostImg: "/Avatar.png",
        members: ["/Avatar.png", "/Avatar.png", "/Avatar.png"],
        extraCount: 5,
        borderColor: "border-green-400",
      },
    ],
  },
  {
    label: "Thu 07",
    events: [
      {
        name: "Herry Kane",
        title: "Marketing Strategy Discussion",
        time: "7:10 AM - 07:50 AM",
        platform: "Meet",
        hostImg: "/Avatar.png",
        members: ["/Avatar.png", "/Avatar.png", "/Avatar.png"],
        extraCount: 8,
        borderColor: "border-purple-400",
      },
      {
        name: "Matt Henry",
        title: "Bi-Weekly Marketing Review",
        time: "8:30 AM - 09:30 AM",
        platform: "Zoom",
        hostImg: "/Avatar.png",
        members: ["/Avatar.png", "/Avatar.png", "/Avatar.png"],
        extraCount: 6,
        borderColor: "border-cyan-400",
      },
    ],
  },
  {
    label: "Fri 08",
    events: [
      {
        name: "Tahsan Khan",
        title: "“Wait, Project Review Meeting",
        time: "8:30 AM - 09:30 AM",
        platform: "Zoom",
        hostImg: "/Avatar.png",
        members: ["/Avatar.png", "/Avatar.png", "/Avatar.png"],
        extraCount: 12,
        borderColor: "border-blue-400",
      },
    ],
  },
  {
    label: "Sat 09",
    events: [
      {
        name: "Azam Khan",
        title: "Employee Recruitment Round",
        time: "8:00 AM - 09:20 AM",
        platform: "",
        hostImg: "/Avatar.png",
        members: [],
        extraCount: 7,
        borderColor: "border-gray-400",
      },
    ],
  },
  {
    label: "Sun 10",
    events: [
      {
        name: "Herry Kane",
        title: "Marketing Strategy Session",
        time: "9:00 AM - 10:00 AM",
        platform: "Meet",
        hostImg: "/Avatar.png",
        members: ["/Avatar.png", "/Avatar.png", "/Avatar.png"],
        extraCount: 9,
        borderColor: "border-yellow-400",
      },
    ],
  },
  {
    label: "Mon 11",
    events: [],
  },
];

function timeToMinutes(time: string): number {
  const [t, ampm] = time.trim().split(" ");
  let [hour, minute] = t.split(":").map(Number);
  if (ampm === "PM" && hour !== 12) hour += 12;
  if (ampm === "AM" && hour === 12) hour = 0;
  return hour * 60 + minute;
}

function getUsedTimeSlots(): string[] {
  const used = new Set<number>();

  meetings.forEach((day) =>
    day.events.forEach((e) => {
      const [start, end] = e.time.split(" - ");
      const startM = timeToMinutes(start);
      const endM = timeToMinutes(end);
      used.add(Math.floor(startM / 60));
      used.add(Math.ceil(endM / 60) - 1);
    })
  );

  // Always include 10 AM (full box)
  used.add(10);

  const sorted = Array.from(used)
    .filter((h) => h >= 5 && h <= 10)
    .sort((a, b) => a - b);

  return sorted.map((h) => {
    const ampm = h < 12 ? "AM" : "PM";
    const display = h % 12 === 0 ? 12 : h % 12;
    return `${display}:00 ${ampm}`;
  });
}

const timeSlots = getUsedTimeSlots();
const MIN_HOUR = 5;
const HOUR_HEIGHT = 8;

export function CalendarView() {
  const [weekOffset, setWeekOffset] = React.useState(0);

  const today = () => setWeekOffset(0);
  const prev = () => setWeekOffset((v) => v - 1);
  const next = () => setWeekOffset((v) => v + 1);

  const currentWeek =
    weekOffset === 0 ? meetings : generateEmptyWeek(weekOffset);

  const base = new Date(2024, 10, 6);
  base.setDate(base.getDate() + weekOffset * 7);
  const header = `${base.toLocaleString("default", {
    month: "long",
  })} ${base.getDate()}, ${base.getFullYear()}`;

  return (
    <div className="">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{header}</h1>
          <p className="text-sm text-gray-500 mt-1">
            You have 2 meetings and 1 event today
          </p>
        </div>
        <div className="flex items-center gap-3">
          <MeetingScheduleModal />
          <TaskModal />
        </div>
      </div>

      {/* Toolbar */}
      <Card className="shadow-sm border-gray-200 p-0 gap-0">
        <div className="flex p-5 items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              className="text-gray-700 rounded-full border-gray-300 bg-white"
              onClick={today}
            >
              Today
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <Select defaultValue="weekly">
              <SelectTrigger className="w-32 rounded-full border-gray-300 bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2 rounded-full text-gray-700 border-gray-300 bg-white"
            >
              <Filter className="w-4 h-4" />
              Filter
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2 rounded-full text-gray-700 border-gray-300 bg-white"
            >
              <Upload className="w-4 h-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Calendar Header */}
        <div
          className="grid bg-white border-y border-gray-200 items-center"
          style={{ gridTemplateColumns: "5rem repeat(6, 1fr)" }}
        >
          <div className="flex items-center justify-center gap-2 p-4 border-r border-gray-200">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={prev}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={next}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {currentWeek.map((d) => (
            <div
              key={d.label}
              className="flex items-center justify-center border-r border-gray-200 last:border-r-0 h-full py-4"
            >
              <span className="text-sm font-medium text-gray-700">
                {d.label}
              </span>
            </div>
          ))}
        </div>

        {/* Calendar Body */}
        <div className="bg-white">
          <div
            className="grid relative"
            style={{ gridTemplateColumns: "5rem repeat(6, 1fr)" }}
          >
            {/* Time Column */}
            <div className="border-r border-gray-200 bg-white sticky left-0 z-10">
              {timeSlots.map((t, i) => {
                const hour = MIN_HOUR + i;
                const isPM = hour >= 12;
                const displayHour = hour % 12 === 0 ? 12 : hour % 12;
                return (
                  <div key={t} className="relative h-30  border-gray-200">
                    <span className="absolute left-2 top-2 text-xs text-gray-500 font-medium">
                      {displayHour}:00 {isPM ? "PM" : "AM"}
                    </span>
                  </div>
                );
              })}
            </div>

            {currentWeek.map((day, dayIndex) => (
              <div
                key={day.label}
                className={`relative border-r border-gray-200 last:border-r-0 ${
                  dayIndex === 0 || dayIndex === currentWeek.length - 1
                    ? "bg-gray-50"
                    : ""
                }`}
              >
                {timeSlots.map((_, i) => (
                  <div key={i} className="h-32 border-b border-gray-200" />
                ))}

                {/* Weekend Diagonal */}
                {(dayIndex === 0 || dayIndex === currentWeek.length - 1) && (
                  <div
                    className="absolute inset-0 pointer-events-none opacity-30"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(200,200,200,.1) 10px, rgba(200,200,200,.1) 20px)",
                    }}
                  />
                )}

                {day.events.map((event, eventIndex) => {
                  const [startStr, endStr] = event.time.split(" - ");
                  const startMins = timeToMinutes(startStr);
                  const endMins = timeToMinutes(endStr);
                  const durationMins = endMins - startMins;

                  const topOffsetMins = startMins - MIN_HOUR * 60;
                  const topRem = (topOffsetMins / 60) * HOUR_HEIGHT;
                  const heightRem = (durationMins / 60) * HOUR_HEIGHT;

                  const maxTop = (10 - MIN_HOUR) * HOUR_HEIGHT;
                  const finalHeight = Math.min(heightRem, maxTop - topRem);

                  if (startMins > 10 * 60) return null;

                  return (
                    <div
                      key={eventIndex}
                      className="absolute left-2 right-2 z-10"
                      style={{
                        top: `${topRem}rem`,
                        height: `${finalHeight}rem`,
                        minHeight: "2.5rem",
                      }}
                    >
                      <MeetingCard meeting={event} />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

/* Generate empty week for navigation */
function generateEmptyWeek(offset: number): Day[] {
  const base = new Date(2024, 10, 6);
  base.setDate(base.getDate() + offset * 7);
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return Array.from({ length: 6 }, (_, i) => {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const dayName = days[d.getDay()];
    const dayNum = d.getDate().toString().padStart(2, "0");
    return {
      label: `${dayName.slice(0, 3)} ${dayNum}`,
      events: [],
    };
  });
}
