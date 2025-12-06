import {
  Home,
  FileDown,
  Briefcase,
  Users,
  User,
  BadgeCheck,
  Layers,
  Mail,
  Phone,
  Video,
  BarChart3,
  LineChart,
  List,
  Image as ImageIcon,
  LayoutGrid
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

import { useLink } from "@/hooks/useMyNavigate"
import { Link, useLocation } from "react-router-dom"


export function AppSidebar() {
  const link = useLink();
   const location = useLocation()

  const isActive = (url: string) =>
    location.pathname === url || location.pathname.startsWith(url + "/")

 
  const menu = [
    {
      label: "Applet",
      items: [
        { title: "Overview",     url: link("overview"),     icon: Home },
        { title: "Leads",        url: link("leads"),        icon: FileDown },
        { title: "Opportunities",url: link("opportunities"),icon: Briefcase },
        { title: "Contacts",     url: link("contacts"),     icon: User },
        { title: "Accounts",     url: link("accounts"),     icon: Users },
        { title: "Deals",        url: link("deals"),        icon: BadgeCheck },
        { title: "Pipelines",    url: link("pipelines"),    icon: Layers },
      ],
    },
    {
      label: "Communications",
      items: [
        { title: "Emails",       url: link("emails"),       icon: Mail },
        { title: "Calls",        url: link("calls"),        icon: Phone },
        { title: "Meetings",     url: link("meetings"),     icon: Video },
      ],
    },
    {
      label: "Analytics",
      items: [
        { title: "Sales Reports",url: link("reports"),      icon: BarChart3 },
        { title: "Performance",  url: link("performance"),  icon: LineChart },
        { title: "Activity",     url: link("activity"),     icon: List },
      ],
    },
    {
      label: "Customization",
      items: [
        { title: "Themes",       url: link("themes"),       icon: ImageIcon },
        { title: "Layouts",      url: link("layouts"),      icon: LayoutGrid },
      ],
    },
  ]
  // ======================================

  return (
    <Sidebar>
      <SidebarContent>

        {menu.map(group => (
          <SidebarGroup key={group.label}>
            
            <SidebarGroupLabel>
              {group.label}
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>

                {group.items.map(item => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild
                     className={`
                        ${isActive(item.url) ? "bg-accent text-accent-foreground" : ""}
                      `}>
                      <Link to={item.url}>
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}

              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}

      </SidebarContent>
    </Sidebar>
  )
}
