import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from "@/components/ui/sidebar";
import Logo from "@/components/logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Bot,
  CheckCircle,
  Download,
  FileText,
  LayoutDashboard,
  LogOut,
  Palette,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ResumeProvider } from "@/contexts/resume-context";

const avatarImage = PlaceHolderImages.find(p => p.id === 'avatar-placeholder');

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <ResumeProvider>
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <Logo />
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/dashboard" isActive tooltip="Dashboard">
                  <LayoutDashboard />
                  Dashboard
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="#" tooltip="Resume Editor">
                  <FileText />
                  Resume Editor
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="#" tooltip="Keyword Optimizer">
                  <Sparkles />
                  Keyword Optimizer
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="#" tooltip="Job Matcher">
                  <Bot />
                  Job Matcher
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="#" tooltip="Templates">
                  <Palette />
                  Templates
                </SidebarMenuButton>
              </SidebarMenuItem>
               <SidebarMenuItem>
                <SidebarMenuButton href="#" tooltip="ATS Check">
                  <CheckCircle />
                  ATS Check
                </SidebarMenuButton>
              </SidebarMenuItem>
               <SidebarMenuItem>
                <SidebarMenuButton href="#" tooltip="Export">
                  <Download />
                  Export
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9">
                {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt="User Avatar" />}
                <AvatarFallback>SN</AvatarFallback>
              </Avatar>
              <div className="flex flex-col text-sm overflow-hidden">
                <span className="font-medium truncate">Sbahle ngidi</span>
                <span className="text-muted-foreground truncate">alex.doe@email.com</span>
              </div>
              <Button variant="ghost" size="icon" className="ml-auto" asChild>
                <a href="/login"><LogOut /></a>
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          {children}
        </SidebarInset>
      </SidebarProvider>
    </ResumeProvider>
  );
}
