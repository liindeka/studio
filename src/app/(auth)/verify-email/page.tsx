'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { verifyEmailSchema, type VerifyEmailSchema } from '@/lib/schemas';

export default function VerifyEmailPage() {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<VerifyEmailSchema>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: {
      code: '',
    },
  });

  const onSubmit = (data: VerifyEmailSchema) => {
    console.log('Verification code submitted', data);
    // Mock successful verification
    toast({
      title: 'Email Verified!',
      description: 'Your account has been created. Welcome to ResumeCraft AI!',
    });
    router.push('/dashboard');
  };

  return (
    <Card>
      <CardHeader className="items-center text-center">
        <CardTitle className="font-headline text-2xl">Check your email</CardTitle>
        <CardDescription>We&apos;ve sent a 6-digit code to your email address.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Verification Code</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="_ _ _ _ _ _" 
                      {...field} 
                      className="text-center text-2xl tracking-[0.5em]"
                      maxLength={6}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              Verify
            </Button>
          </form>
        </Form>
        <div className="mt-6 text-center text-sm">
          <p className="text-muted-foreground">Didn&apos;t receive a code?</p>
          <Button variant="link" className="p-0 h-auto">
            Resend code
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
