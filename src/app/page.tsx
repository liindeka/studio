import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Bot, FileText, Palette, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Logo from '@/components/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'AI-Powered Content',
    description: 'Generate compelling resume sections with our advanced AI, tailored to your career goals.',
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'Keyword Optimization',
    description: 'Boost your resume\'s visibility with industry-specific keywords to pass through ATS filters.',
  },
  {
    icon: <FileText className="h-8 w-8 text-primary" />,
    title: 'Job Description Matching',
    description: 'Analyze job descriptions and get instant feedback on how well your resume matches.',
  },
  {
    icon: <Palette className="h-8 w-8 text-primary" />,
    title: 'Professional Templates',
    description: 'Choose from a variety of professionally designed templates to make your resume stand out.',
  },
];

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Logo />
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">
              Sign Up <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="flex-grow">
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="flex flex-col items-start text-left">
                <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6">
                  Craft your perfect resume with AI
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-8">
                  ResumeCraft AI helps you build a professional, ATS-friendly resume in minutes. Stop guessing, start applying.
                </p>
                <Button size="lg" asChild>
                  <Link href="/signup">
                    Get Started for Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
              <div className="relative h-80 md:h-full w-full rounded-lg overflow-hidden shadow-2xl">
                 {heroImage && <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  data-ai-hint={heroImage.imageHint}
                  fill
                  style={{ objectFit: 'cover' }}
                  priority
                />}
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-20 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">A smarter way to build your resume</h2>
              <p className="text-lg md:text-xl text-muted-foreground mt-4 max-w-3xl mx-auto">
                Leverage cutting-edge AI to create a resume that opens doors.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center bg-card">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                      {feature.icon}
                    </div>
                    <CardTitle className="font-headline mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex justify-between items-center">
          <Logo />
          <p className="text-muted-foreground text-sm">&copy; {new Date().getFullYear()} ResumeCraft AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
