import { Card, CardContent } from "@/components/ui/card";
import TemplateSelector from "./template-selector";
import AtsCheck from "./ats-check";
import ExportResume from "./export-resume";

export default function RightPanel() {
  return (
    <Card>
        <CardContent className="p-4 space-y-6">
            <div id="template-selector">
              <TemplateSelector />
            </div>
            <div id="ats-check">
              <AtsCheck />
            </div>
            <div id="export-resume">
              <ExportResume />
            </div>
        </CardContent>
    </Card>
  );
}
