
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { type ImagePlaceholder } from '@/lib/placeholder-images';
import { Sparkles } from 'lucide-react';

type Treatment = ImagePlaceholder & {
  title: string;
  details: string;
};

interface TreatmentCardProps {
  treatment: Treatment;
}

export function TreatmentCard({ treatment }: TreatmentCardProps) {
  return (
    <Card className="group flex flex-col overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
      <div className="relative aspect-video w-full">
        <Image
          src={treatment.imageUrl}
          alt={treatment.title}
          fill
          className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
          data-ai-hint={treatment.imageHint}
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-6 bg-card">
        <div>
          <CardTitle className="font-headline">{treatment.title}</CardTitle>
          <CardDescription className="mt-2">{treatment.description}</CardDescription>
          <p className="mt-4 text-sm text-muted-foreground">{treatment.details}</p>
        </div>
        <Button className="mt-6 w-full">
          <Sparkles className="mr-2 h-4 w-4" />
          Initiate Protocol
        </Button>
      </div>
    </Card>
  );
}
