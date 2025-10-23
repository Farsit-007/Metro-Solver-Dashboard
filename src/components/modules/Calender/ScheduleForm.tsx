"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar, Users, MessageSquare, Phone, Check } from "lucide-react";
interface MeetingFormData {
  taskTitle: string;
  name: string;
  dueDate: string; // YYYY-MM-DD format
  conversationType: "message" | "audio";
  appType: string[]; // e.g., ["On Zoom", "On Slack"]
}
export default function MeetingScheduleModal() {
  const [open, setOpen] = useState(false);
  const [selectedMembers, setSelectedMembers] = useState(["olivia"]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [conversationType, setConversationType] = useState("message");
  const today = new Date();
  const formattedToday = today.toISOString().split("T")[0]; 

  const { register, handleSubmit, setValue, watch, reset } = useForm<MeetingFormData>({
    defaultValues: {
      taskTitle: "Meeting Client for Dashboard UI",
      name: "Shorab Hossen",
      dueDate: formattedToday,
      conversationType: "message",
      appType: ["On Zoom"],
    },
  });

  const watchAppTypes = watch("appType") || [];

  const members = [
    { id: "olivia", name: "Olivia Rhye", username: "@olivia", avatar: "👤" },
    {
      id: "marvin",
      name: "Marvin McKinney",
      username: "@olivia",
      avatar: "👤",
    },
    { id: "guy", name: "Guy Hawkins", username: "@olivia", avatar: "👤" },
    { id: "arlene", name: "Arlene McCoy", username: "@olivia", avatar: "👤" },
    { id: "robert", name: "Robert Fox", username: "@olivia", avatar: "👤" },
  ];

  const appOptions = [
    { value: "On Zoom", label: "On Zoom" },
    { value: "On Slack", label: "On Slack" },
    { value: "On Meet", label: "On Meet" },
    { value: "On Own", label: "On Own" },
  ];

  const toggleMember = (memberId : string) => {
    setSelectedMembers((prev) =>
      prev.includes(memberId)
        ? prev.filter((id) => id !== memberId)
        : [...prev, memberId]
    );
  };

  const toggleAppType = (appType : string) => {
    const current = watchAppTypes;
    const updated = current.includes(appType)
      ? current.filter((type) => type !== appType)
      : [...current, appType];
    setValue("appType", updated);
  };

  const onSubmit = (data : MeetingFormData) => {
    const formData = {
      ...data,
      selectedMembers: selectedMembers.map(
        (id) => members.find((m) => m.id === id)?.name
      ),
    };
    console.log("Form Data:", formData);
    reset();
    setOpen(false);
  };

  const filteredMembers = members.filter((member) =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex items-center justify-center ">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            className="flex items-center cursor-pointer rounded-full gap-2 text-gray-700 border-gray-300 bg-white"
          >
            <Calendar className="w-4 h-4" />
            Schedule
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-8">
          <DialogHeader className="">
            <DialogTitle className="text-2xl font-semibold border-b-2 border-dotted pb-6">
              Project Meeting Schedule
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 ">
            {/* Task Title */}
            <div className="space-y-2">
              <Label htmlFor="taskTitle" className="text-sm font-semibold">
                Task Title
              </Label>
              <Input
                id="taskTitle"
                className="border-gray-300"
                {...register("taskTitle")}
              />
            </div>

            {/* Name and Add Member Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-semibold">
                  Name
                </Label>
                <div className="relative">
                  <Users className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                  <Input
                    id="name"
                    className="pl-10 border-gray-300"
                    {...register("name")}
                  />
                </div>
              </div>

              <div className="space-y-2 relative">
                <Label htmlFor="addMember" className="text-sm font-semibold">
                  Add Member
                </Label>
                <div className="relative">
                  <Users className="absolute left-3 top-3 h-4 w-4 text-gray-500 z-10" />
                  <Input
                    id="addMember"
                    placeholder="Search something here..."
                    className="pl-10 pr-10 border-gray-300"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setShowDropdown(true)}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-3 text-gray-400"
                    onClick={() => setShowDropdown(!showDropdown)}
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                </div>

                {/* Members Dropdown */}
                {showDropdown && (
                  <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-y-auto">
                    {filteredMembers.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 cursor-pointer"
                        onClick={() => toggleMember(member.id)}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-sm">
                            {member.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-medium text-sm">
                              {member.name}
                            </div>
                            <div className="text-xs text-gray-500">
                              {member.username}
                            </div>
                          </div>
                        </div>
                        {selectedMembers.includes(member.id) && (
                          <Check className="w-5 h-5 text-green-600" />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Due Date */}
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
              <Label htmlFor="dueDate" className="text-sm font-semibold">
                Due Date
              </Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                <Input
                  id="dueDate"
                  className="pl-10 border-gray-300"
                  {...register("dueDate")}
                />
              </div>
            </div>
              </div>
           

            {/* Conversation Type */}
            <div className="space-y-3">
              <Label className="text-sm font-semibold">
                What type of conversation?
              </Label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setConversationType("message");
                    setValue("conversationType", "message");
                  }}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-full border-2 transition-colors ${
                    conversationType === "message"
                      ? "border-purple-600 bg-purple-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-sm font-medium">Message</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConversationType("audio");
                    setValue("conversationType", "audio");
                  }}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-full border-2 transition-colors ${
                    conversationType === "audio"
                      ? "border-purple-600 bg-purple-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <Phone className="w-4 h-4" />
                  <span className="text-sm font-medium">Audio</span>
                </button>
              </div>
            </div>

            {/* App Type */}
            <div className="space-y-3">
              <Label className="text-sm font-semibold">
                What type of app conversation you want?
              </Label>
              <Input
                placeholder="On Zoom"
                className="border-gray-300 mb-3"
                readOnly
              />
              <div className="grid grid-cols-2 gap-4">
                {appOptions.map((option) => (
                  <div
                    key={option.value}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id={option.value}
                        checked={watchAppTypes.includes(option.value)}
                        onCheckedChange={() => toggleAppType(option.value)}
                      />
                      <Label
                        htmlFor={option.value}
                        className="text-sm cursor-pointer"
                      >
                        {option.label}
                      </Label>
                    </div>
                    {watchAppTypes.includes(option.value) && (
                      <Check className="w-4 h-4 text-green-600" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1 rounded-full"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                className="flex-1 bg-[#320D47] rounded-full"
                onClick={handleSubmit(onSubmit)}
              >
                Book Now
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
