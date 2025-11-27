'use client';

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
import { ResumeProvider, useResume } from "@/contexts/resume-context";
import { useAuth, useUser } from "@/firebase";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "next/navigation";

const avatarImage = PlaceHolderImages.find(p => p.id === 'avatar-placeholder');

function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const { setActiveTab, activeTab } = useResume();
  const router = useRouter();

  const handleLogout = () => {
    auth.signOut();
  };

  const handleNav = (tab: 'editor' | 'job-matcher' | 'keyword-optimizer') => {
    router.push('/dashboard');
    setActiveTab(tab);
  };
  
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard" isActive={activeTab === 'editor'} tooltip="Dashboard">
                <LayoutDashboard />
                Dashboard
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => handleNav('editor')} isActive={activeTab === 'editor'} tooltip="Resume Editor">
                <FileText />
                Resume Editor
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => handleNav('keyword-optimizer')} isActive={activeTab === 'keyword-optimizer'} tooltip="Keyword Optimizer">
                <Sparkles />
                Keyword Optimizer
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => handleNav('job-matcher')} isActive={activeTab === 'job-matcher'} tooltip="Job Matcher">
                <Bot />
                Job Matcher
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => scrollTo('template-selector')} tooltip="Templates">
                <Palette />
                Templates
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton onClick={() => scrollTo('ats-check')} tooltip="ATS Check">
                <CheckCircle />
                ATS Check
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton onClick={() => scrollTo('export-resume')} tooltip="Export">
                <Download />
                Export
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          {isUserLoading ? (
            <div className="flex items-center gap-3">
              <Skeleton className="h-9 w-9 rounded-full" />
              <div className="flex flex-col gap-1 text-sm overflow-hidden">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-32" />
              </div>
            </div>
          ) : user ? (
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9">
                <AvatarImage src={user.photoURL || avatarImage?.imageUrl} alt="User Avatar" />
                <AvatarFallback>{user.displayName?.charAt(0) || user.email?.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col text-sm overflow-hidden">
                <span className="font-medium truncate">{user.displayName || 'User'}</span>
                <span className="text-muted-foreground truncate">{user.email}</span>
              </div>
              <Button variant="ghost" size="icon" className="ml-auto" onClick={handleLogout}>
                <LogOut />
              </Button>
            </div>
          ) : (
             <Button asChild className="w-full">
              <a href="/login">Log In</a>
            </Button>
          )}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}


export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <ResumeProvider>
      <AppLayoutContent>{children}</AppLayoutContent>
    </ResumeProvider>
  );
}
