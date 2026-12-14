"use client"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import { HugeiconsIcon } from "@hugeicons/react"
import {ArrowRight01Icon, HugeiconsFreeIcons} from "@hugeicons/core-free-icons"

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: typeof HugeiconsFreeIcons
    isActive?: boolean
    items?: {
      key: string
      isActive?: boolean,
      title: string
      subtitle: string | null
      url: string
    }[]
  }[]
}) {
  return (
      <SidebarMenu>
        {items.map((item) => (
          <Collapsible
            key={item.title}
            defaultOpen={item.isActive}
            className="group/collapsible"
            render={<SidebarMenuItem />}
          >
            <CollapsibleTrigger
              render={<SidebarMenuButton tooltip={item.title} />}
            >
              <HugeiconsIcon icon={item.icon ?? HugeiconsFreeIcons}/>
              <span>{item.title}</span>
              <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} className="ml-auto transition-transform duration-200 group-data-open/collapsible:rotate-90" />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarMenuSub className="gap-2">
                {item.items?.map((subItem) => (
                  <SidebarMenuSubItem key={subItem.key}>
                    <SidebarMenuSubButton size="md" isActive={subItem.isActive} render={<a href={subItem.url} />}>
                      <span className="w-full ">{subItem.title}</span>
                      {subItem.subtitle && (
                          <span className="text-xs text-muted-foreground overflow-clip w-fit">{subItem.subtitle}</span>
                      )}
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            </CollapsibleContent>
          </Collapsible>
        ))}
      </SidebarMenu>
  )
}
