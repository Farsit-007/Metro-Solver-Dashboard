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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar, Clock, User, Tag, Upload, Plus } from "lucide-react";

type TaskFormData = {
  taskTitle: string;
  description: string;
  member: string;
  label: string;
  dueDate: string;
  time: string;
  group: "To Do" | "In Progress" | "Need Review" | "Done";
  priority: "Urgent" | "High" | "Normal" | "Low";
  file: File | null;
};

export default function TaskModal() {
  const [open, setOpen] = useState(false);
  const { register, handleSubmit, setValue, watch, reset } =
    useForm<TaskFormData>({
      defaultValues: {
        taskTitle: "",
        description: "",
        member: "",
        label: "",
        dueDate: "",
        time: "",
        group: "To Do",
        priority: "Urgent",
        file: null,
      },
    });

  const watchGroup = watch("group");
  const watchPriority = watch("priority");

  const onSubmit = (data: TaskFormData) => {
    console.log("Form Data:", data);
    reset();
    setOpen(false);
  };

  const groups = [
    { value: "To Do", label: "To Do", color: "text-red-500" },
    { value: "In Progress", label: "In Progress", color: "text-orange-500" },
    { value: "Need Review", label: "Need Review", color: "text-blue-500" },
    { value: "Done", label: "Done", color: "text-green-500" },
  ];

  const priorities = [
    { value: "Urgent", label: "Urgent", color: "text-red-500" },
    { value: "High", label: "High", color: "text-yellow-500" },
    { value: "Normal", label: "Normal", color: "text-purple-500" },
    { value: "Low", label: "Low", color: "text-gray-400" },
  ];

  const colorOptions = [
    "bg-purple-500",
    "bg-pink-500",
    "bg-yellow-500",
    "bg-blue-500",
    "bg-cyan-500",
    "bg-red-500",
    "bg-green-500",
    "bg-orange-500",
  ];

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSubmit(onSubmit)(e);
  };
  console.log(handleFormSubmit);

  return (
    <div className="flex items-center justify-center  bg-gray-100">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button className="bg-[#320D47] rounded-full cursor-pointer text-white flex items-center gap-2  px-6">
            <Plus className="w-4 h-4" />
            Create Task
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl  overflow-y-auto p-8">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold border-b-2 border-dotted pb-6">
              Create New Task
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 ">
            {/* Task Title */}
            <div className="space-y-2">
              <Label htmlFor="taskTitle">Task Title</Label>
              <Input
                id="taskTitle"
                placeholder="Meeting Client for Dashboard UI"
                {...register("taskTitle")}
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Write Description</Label>
              <Textarea
                id="description"
                placeholder="Meeting with a client for a Dashboard UI project..."
                rows={3}
                {...register("description")}
              />
            </div>

            {/* Member and Labels Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2 w-full">
                <Label htmlFor="member">Add Member</Label>
                <Select onValueChange={(value) => setValue("member", value)}>
                  <SelectTrigger id="member">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <SelectValue placeholder="Shorab Hossen" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="shorab">Shorab Hossen</SelectItem>
                    <SelectItem value="john">John Doe</SelectItem>
                    <SelectItem value="jane">Jane Smith</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="label">Add Labels</Label>
                <Select onValueChange={(value) => setValue("label", value)}>
                  <SelectTrigger id="label">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      <SelectValue placeholder="Meeting" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="meeting">Meeting</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="review">Review</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Due Date and Time Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dueDate">Due Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                  <Input
                    id="dueDate"
                    type="date"
                    className="pl-10"
                    {...register("dueDate")}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="time">Add Time</Label>
                <div className="relative">
                  <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                  <Input
                    id="time"
                    type="time"
                    className="pl-10"
                    {...register("time")}
                  />
                </div>
              </div>
            </div>

            {/* Group and Priority Row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Add Group</Label>
                <RadioGroup
                  value={watchGroup}
                  onValueChange={(value) =>
                    setValue("group", value as TaskFormData["group"])
                  }
                >
                  {groups.map((group) => (
                    <div
                      key={group.value}
                      className="flex items-center space-x-2"
                    >
                      <RadioGroupItem value={group.value} id={group.value} />
                      <Label
                        htmlFor={group.value}
                        className={`cursor-pointer ${group.color}`}
                      >
                        {group.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label>Set Priority</Label>
                <RadioGroup
                  value={watchPriority}
                  onValueChange={(value) =>
                    setValue("priority", value as TaskFormData["priority"])
                  }
                >
                  {priorities.map((priority) => (
                    <div
                      key={priority.value}
                      className="flex items-center space-x-2"
                    >
                      <RadioGroupItem
                        value={priority.value}
                        id={priority.value}
                      />
                      <Label
                        htmlFor={priority.value}
                        className={`cursor-pointer ${priority.color}`}
                      >
                        {priority.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </div>

            {/* File Upload */}
            <div className="space-y-2">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600">
                  <span className="text-purple-600 cursor-pointer hover:underline">
                    Click to upload
                  </span>{" "}
                  or drag and drop
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  SVG, PNG, JPG or GIF (max. 800x400px)
                </p>
              </div>
            </div>

            {/* Color Options */}
            <div className="flex gap-2 justify-between">
              {colorOptions.map((color, index) => (
                <div
                  key={index}
                  className={`w-12 h-8 rounded ${color} cursor-pointer hover:opacity-80`}
                />
              ))}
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
                Save
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
