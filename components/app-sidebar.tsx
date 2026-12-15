'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem, SidebarRail, SidebarTrigger,
} from "@/components/ui/sidebar";
import {authClient} from "@/lib/auth-client";
import {NavUser} from "@/components/sidebar-footer";
import {NavMain} from "@/components/nav-main";
import {
    Home07Icon,
    HospitalBed02Icon,
} from "@hugeicons/core-free-icons";
import {HugeiconsIcon} from "@hugeicons/react";
import {useEffect, useState} from "react";

export function AppSidebar({patients} : {patients: {
        id: number
        ownerId: string
        firstName: string
        lastName: string
        phone: string | null
        createdAt: Date | null
        updatedAt: Date | null
    }[]}) {
  const pathname = usePathname();

  useEffect(() => {
      authClient.getSession().then((session) => {
          if (!session.data?.user) {
              location.replace("/login");
          }
      })
  }, [])

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex flex-col w-full">
            <div className="flex flex-col w-full items-end">
                <SidebarTrigger aria-label="Toggle sidebar" />
            </div>
            <Link href="/" className="text-3xl font-extralight pt-5 overflow-hidden whitespace-nowrap text-clip">
                Lumonia
            </Link>
        </div>
      </SidebarHeader>
      <SidebarContent className="pt-2">
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
              <SidebarMenuItem key="/">
                <SidebarMenuButton
                  render={<Link href={"/"} />}
                  isActive={pathname === "/"}
                >
                <HugeiconsIcon icon={Home07Icon} />
                  Home
                </SidebarMenuButton>
              </SidebarMenuItem>
                  <NavMain items={[
                      {
                          isActive: true,
                          title: "Patients",
                          url: pathname as string,
                          icon: HospitalBed02Icon,
                          items: patients.map((item) => {
                              return {
                                  isActive: pathname?.endsWith(`patients/${item.id}`),
                                  key: item.id.toString(),
                                  subtitle: item.phone,
                                  title: item.firstName.substring(0, 1).toLocaleUpperCase() + item.firstName.substring(1) + " " + item.lastName.substring(0, 1).toLocaleUpperCase() + item.lastName.substring(1),
                                  url: `/patients/${item.id}`
                              }
                          }),
                      }
                  ]}/>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
      </SidebarContent>
        <NavUser/>
      <SidebarRail />
    </Sidebar>
  );
}
