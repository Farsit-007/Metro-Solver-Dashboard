import { AppSidebar } from "@/components/modules/Sidebar/app-sidebar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AppSidebar >
      {children}
    </AppSidebar>
  )
}
