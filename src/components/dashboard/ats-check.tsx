import { CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

const atsChecks = [
    { id: 'font', text: 'Uses standard, readable fonts' },
    { id: 'format', text: 'Single-column format, no tables' },
    { id: 'keywords', text: 'Includes relevant keywords' },
    { id: 'headings', text: 'Standard section headings (e.g., "Experience")' },
    { id: 'graphics', text: 'No images, charts, or graphics' },
];

export default function AtsCheck() {
    // In a real app, this would dynamically check the resume content
    const passedChecks = ['font', 'format', 'headings', 'graphics', 'keywords'];

    return (
        <div>
            <h3 className="font-headline text-lg font-semibold mb-4">ATS Compatibility</h3>
            <Card className="bg-muted/50">
                <CardHeader className="pb-2">
                    <CardDescription>Ensuring your resume passes automated screening.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2 text-sm">
                        {atsChecks.map(check => (
                            <li key={check.id} className="flex items-center">
                                <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" />
                                <span className={passedChecks.includes(check.id) ? 'text-foreground' : 'text-muted-foreground'}>{check.text}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}
