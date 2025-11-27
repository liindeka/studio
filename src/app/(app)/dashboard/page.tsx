import { Card } from "@/components/ui/card";
import MainPanel from "@/components/dashboard/main-panel";
import ResumePreview from "@/components/dashboard/resume-preview";
import RightPanel from "@/components/dashboard/right-panel";

export default function DashboardPage() {
  return (
    <div className="flex h-full min-h-screen flex-col bg-muted/40">
      <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8 lg:grid-cols-3 xl:grid-cols-3">
        <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
          <Card className="h-full">
            <MainPanel />
          </Card>
        </div>
        <div className="grid auto-rows-max items-start gap-4 md:gap-8">
            <ResumePreview />
            <RightPanel />
        </div>
      </main>
    </div>
  );
}
