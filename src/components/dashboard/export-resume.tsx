'use client';

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Download, FileDown, FileText, Printer } from "lucide-react";

export default function ExportResume() {
    const { toast } = useToast();

    const handlePrint = () => {
        window.print();
    };

    const handleNotImplemented = (format: string) => {
        toast({
            title: "Feature Coming Soon",
            description: `${format} export is not yet available.`,
        });
    }

    return (
        <div>
             <h3 className="font-headline text-lg font-semibold mb-4">Export</h3>
             <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" onClick={handlePrint}>
                    <Printer className="mr-2 h-4 w-4" />
                    PDF
                </Button>
                <Button variant="outline" onClick={() => handleNotImplemented('DOCX')}>
                    <FileText className="mr-2 h-4 w-4" />
                    DOCX
                </Button>
                 <Button variant="outline" className="col-span-2" onClick={() => handleNotImplemented('HTML')}>
                    <FileDown className="mr-2 h-4 w-4" />
                    HTML
                </Button>
            </div>
            <style jsx global>{`
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    #resume-preview, #resume-preview * {
                        visibility: visible;
                    }
                    #resume-preview {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        height: 100%;
                        transform: scale(1);
                    }
                    @page {
                        size: A4;
                        margin: 0;
                    }
                }
            `}</style>
        </div>
    )
}
