'use client';

import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useResume } from '@/contexts/resume-context';
import { resumeSchema, type ResumeSchema } from '@/lib/schemas';
import { PlusCircle, Save, Sparkles, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateResumeContent } from '@/lib/actions';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { useState } from 'react';


export default function ResumeEditorForm() {
    const { resumeData, setResumeData, setLoading, loading } = useResume();
    const { toast } = useToast();
    const [isAiDialogOpen, setAiDialogOpen] = useState(false);
    const [aiInputs, setAiInputs] = useState({ workHistory: '', skills: '', desiredJobRole: '' });

    const form = useForm<ResumeSchema>({
        resolver: zodResolver(resumeSchema),
        defaultValues: resumeData,
    });

    const { fields: experienceFields, append: appendExperience, remove: removeExperience } = useFieldArray({
        control: form.control,
        name: "experience",
    });

    const { fields: educationFields, append: appendEducation, remove: removeEducation } = useFieldArray({
        control: form.control,
        name: "education",
    });

    const onSubmit = (data: ResumeSchema) => {
        setResumeData(data);
        toast({
            title: "Resume Saved",
            description: "Your changes have been successfully saved.",
        });
    };

    const handleGenerateWithAi = async () => {
        setLoading('content-generation', true);
        const result = await generateResumeContent(aiInputs);
        setLoading('content-generation', false);
        setAiDialogOpen(false);

        if (result.success && result.data) {
            const { resumeContent } = result.data;
            form.setValue('summary', resumeContent);
            setResumeData(form.getValues());
            toast({
                title: "AI Generation Complete",
                description: "Your new summary has been generated.",
            });
        } else {
            toast({
                variant: 'destructive',
                title: "AI Generation Failed",
                description: result.error,
            });
        }
    };


    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardHeader>
                    <CardTitle className="font-headline">Resume Content</CardTitle>
                    <CardDescription>Fill out the sections below to build your resume.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8 max-h-[65vh] overflow-y-auto p-6">
                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h3 className="font-headline text-lg font-semibold">Contact Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField control={form.control} name="fullName" render={({ field }) => (<FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>Email</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            <FormField control={form.control} name="phoneNumber" render={({ field }) => (<FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            <FormField control={form.control} name="linkedIn" render={({ field }) => (<FormItem><FormLabel>LinkedIn Profile</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <h3 className="font-headline text-lg font-semibold">Professional Summary</h3>
                            <Dialog open={isAiDialogOpen} onOpenChange={setAiDialogOpen}>
                                <DialogTrigger asChild>
                                    <Button type="button" variant="outline" size="sm"><Sparkles className="mr-2 h-4 w-4" />Generate with AI</Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Generate Summary with AI</DialogTitle>
                                        <DialogDescription>Provide some details and let AI write a compelling summary for you.</DialogDescription>
                                    </DialogHeader>
                                    <div className="grid gap-4 py-4">
                                        <Textarea placeholder="Briefly describe your work history..." value={aiInputs.workHistory} onChange={e => setAiInputs(p => ({ ...p, workHistory: e.target.value }))} />
                                        <Textarea placeholder="List your key skills..." value={aiInputs.skills} onChange={e => setAiInputs(p => ({ ...p, skills: e.target.value }))} />
                                        <Input placeholder="Enter your desired job role..." value={aiInputs.desiredJobRole} onChange={e => setAiInputs(p => ({ ...p, desiredJobRole: e.target.value }))} />
                                    </div>
                                    <DialogFooter>
                                        <Button onClick={handleGenerateWithAi} disabled={loading['content-generation']}>
                                            {loading['content-generation'] ? "Generating..." : "Generate"}
                                        </Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </div>
                        <FormField control={form.control} name="summary" render={({ field }) => (<FormItem><FormControl><Textarea rows={5} {...field} /></FormControl><FormMessage /></FormItem>)} />
                    </div>

                    {/* Experience */}
                    <div className="space-y-4">
                        <h3 className="font-headline text-lg font-semibold">Work Experience</h3>
                        {experienceFields.map((field, index) => (
                            <Card key={field.id} className="p-4 bg-muted/50">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField control={form.control} name={`experience.${index}.jobTitle`} render={({ field }) => (<FormItem><FormLabel>Job Title</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                                    <FormField control={form.control} name={`experience.${index}.company`} render={({ field }) => (<FormItem><FormLabel>Company</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                                    <FormField control={form.control} name={`experience.${index}.startDate`} render={({ field }) => (<FormItem><FormLabel>Start Date</FormLabel><FormControl><Input placeholder="e.g., Jan 2021" {...field} /></FormControl></FormItem>)} />
                                    <FormField control={form.control} name={`experience.${index}.endDate`} render={({ field }) => (<FormItem><FormLabel>End Date</FormLabel><FormControl><Input placeholder="e.g., Present" {...field} /></FormControl></FormItem>)} />
                                </div>
                                <div className="mt-4">
                                <FormField control={form.control} name={`experience.${index}.description`} render={({ field }) => (<FormItem><FormLabel>Description</FormLabel><FormControl><Textarea rows={4} {...field} /></FormControl></FormItem>)} />
                                </div>
                                <Button type="button" variant="ghost" size="sm" className="mt-2 text-destructive hover:text-destructive" onClick={() => removeExperience(index)}><Trash2 className="mr-2 h-4 w-4" />Remove</Button>
                            </Card>
                        ))}
                        <Button type="button" variant="outline" onClick={() => appendExperience({ id: `exp${Date.now()}`, jobTitle: '', company: '', startDate: '', endDate: '', description: '' })}><PlusCircle className="mr-2 h-4 w-4" />Add Experience</Button>
                    </div>

                    {/* Education */}
                     <div className="space-y-4">
                        <h3 className="font-headline text-lg font-semibold">Education</h3>
                        {educationFields.map((field, index) => (
                             <Card key={field.id} className="p-4 bg-muted/50">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField control={form.control} name={`education.${index}.degree`} render={({ field }) => (<FormItem><FormLabel>Degree / Certificate</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                                    <FormField control={form.control} name={`education.${index}.school`} render={({ field }) => (<FormItem><FormLabel>School / Institution</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                                </div>
                                <div className="mt-4">
                                <FormField control={form.control} name={`education.${index}.graduationDate`} render={({ field }) => (<FormItem><FormLabel>Graduation Date</FormLabel><FormControl><Input placeholder="e.g., May 2020" {...field} /></FormControl></FormItem>)} />
                                </div>
                                <Button type="button" variant="ghost" size="sm" className="mt-2 text-destructive hover:text-destructive" onClick={() => removeEducation(index)}><Trash2 className="mr-2 h-4 w-4" />Remove</Button>
                            </Card>
                        ))}
                        <Button type="button" variant="outline" onClick={() => appendEducation({ id: `edu${Date.now()}`, degree: '', school: '', graduationDate: '' })}><PlusCircle className="mr-2 h-4 w-4" />Add Education</Button>
                    </div>

                    {/* Skills */}
                     <div className="space-y-2">
                        <h3 className="font-headline text-lg font-semibold">Skills</h3>
                        <FormField control={form.control} name="skills" render={({ field }) => (<FormItem><FormLabel className="text-sm text-muted-foreground">Enter skills separated by commas</FormLabel><FormControl><Textarea rows={3} {...field} /></FormControl><FormMessage /></FormItem>)} />
                    </div>

                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button type="submit"><Save className="mr-2 h-4 w-4" />Save Changes</Button>
                </CardFooter>
            </form>
        </Form>
    )
}
