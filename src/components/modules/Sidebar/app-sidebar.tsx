"use client";
import { useState } from "react";
import {
  Home,
  Search,
  Settings,
  User,
  ChevronRight,
  LogOut,
  UserCircle,
  Clock,
  Calendar,
  Users,
  BarChart,
  Target,
  MessageCircle,
  CheckSquare,
  CalendarDays,
  Handshake,
  Briefcase,
  Newspaper,
  BookOpen,
  FileText,
  Bot,
  BellDotIcon,
  ChevronLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

const navigation = [
  { name: "Dashboard", href: "/", icon: Home, current: true },
  { name: "Time Tracking", href: "#", icon: Clock, current: false },
  { name: "Meetings", href: "#", icon: Calendar, current: false },
  { name: "Employees", href: "#", icon: Users, current: false },
  { name: "Company Statistic", href: "#", icon: BarChart, current: false },
  { name: "Recruitment", href: "#", icon: Target, current: false },
  { name: "Messages", href: "#", icon: MessageCircle, current: false },
  { name: "Task", href: "#", icon: CheckSquare, current: false },
  { name: "Calendar", href: "/calender", icon: CalendarDays, current: false },
  { name: "Project Collaboration", href: "#", icon: Handshake, current: false },
  { name: "HRMC", href: "#", icon: Briefcase, current: false },
  { name: "NewsFeed", href: "#", icon: Newspaper, current: false },
  { name: "Course", href: "#", icon: BookOpen, current: false },
  { name: "Policies", href: "#", icon: FileText, current: false },
  { name: "Metro Assistant", href: "#", icon: Bot, current: false },
  { name: "Setting", href: "#", icon: Settings, current: false },
];

export function AppSidebar({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex ">
      <div
        className={cn(
          "fixed top-0 left-0 z-50 flex flex-col h-screen bg-sidebar border-r  transition-all duration-300 ease-in-out",
          isCollapsed ? "w-16" : "w-64"
        )}
      >
        <div className="flex items-center justify-between p-4  h-[80px]">
          <div
            className={cn(
              "flex items-center gap-3",
              isCollapsed && "justify-center"
            )}
          >
            {!isCollapsed && (
              <div>
                <h1 className="text-lg font-semibold text-sidebar-foreground">
                  <Image
                    src={"/logo.png"}
                    alt="Logo"
                    width={150}
                    height={150}
                  />
                </h1>
              </div>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className=" cursor-pointer bg-black text-white"
          >
            {isCollapsed ? (
              <ChevronLeft className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-2 space-y-2">
          <div className="space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "group flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 hover-lift",
                    isActive
                      ? "text-sidebar-primary-foreground shadow-sm animate-shimmer-border"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                  style={
                    isActive
                      ? {
                          background:
                            "linear-gradient(181.5deg, #6331F1 0.44%, #6331F1 55.78%, #6D43E4 72.02%, #9F63FF 104.85%)",
                        }
                      : {}
                  }
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  {!isCollapsed && (
                    <>
                      <span className="flex-1">{item.name}</span>
                      {isActive && (
                        <ChevronRight className="w-4 h-4 opacity-60" />
                      )}
                    </>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* User Profile */}
        <div className="p-4 ">
          <button className="w-full cursor-pointer flex items-center gap-3 px-3 py-2 text-sm  rounded-md transition-colors hover-lift">
            <LogOut className="w-4 h-4" />
            {!isCollapsed && "Logout"}
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col min-h-screen p-6 pt-8">
        <header
          className={cn(
            "fixed top-0 right-0 h-[80px] bg-card border-b border-border px-6 flex items-center justify-between z-40",
            isCollapsed ? "left-16" : "left-64"
          )}
        >
          <div className="flex items-center w-full justify-between">
            <div className="flex items-center gap-4 flex-1 max-w-md">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search projects, files, or content..."
                  className="pl-10 bg-background border-border hover:border-primary/50 focus:border-primary transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-[#F7F7F7] rounded-full p-2 border">
                <BellDotIcon
                className="cursor-pointer text-gray-700"
                size={20}
              />
              </div>

              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  className="hover:bg-sidebar-accent hover-lift p-1"
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                >
                  <Avatar className="w-7 h-7 border-2 border-primary/20">
                    <AvatarImage src="/professional-avatar.png" />
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                      JD
                    </AvatarFallback>
                  </Avatar>
                </Button>

                {isProfileOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50 animate-fade-in">
                    <div className="p-2">
                      <div className="px-3 py-2 border-b border-border">
                        <p className="text-sm font-medium text-foreground">
                          John Doe
                        </p>
                        <p className="text-xs text-muted-foreground">
                          john@example.com
                        </p>
                      </div>
                      <div className="mt-2 space-y-1">
                        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-foreground hover:bg-sidebar-accent rounded-md transition-colors hover-lift">
                          <UserCircle className="w-4 h-4" />
                          Profile
                        </button>
                        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-foreground hover:bg-sidebar-accent rounded-md transition-colors hover-lift">
                          <User className="w-4 h-4" />
                          Account
                        </button>
                        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-foreground hover:bg-sidebar-accent rounded-md transition-colors hover-lift">
                          <Settings className="w-4 h-4" />
                          Settings
                        </button>
                        <div className="border-t border-border my-1" />
                        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-destructive hover:bg-destructive/10 rounded-md transition-colors hover-lift">
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main
          className={cn(
            "flex-1 flex flex-col gap-4  pt-16 transition-all duration-300",
            isCollapsed ? "ml-16" : "ml-64"
          )}
        >
          <div className="  flex-1 rounded-xl ">{children}</div>
        </main>
      </div>
    </div>
  );
}
