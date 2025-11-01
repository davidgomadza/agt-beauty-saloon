
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { placeholderImages } from '@/lib/placeholder-images';
import { TreatmentCard } from './treatment-card';

const treatmentsData = [
  {
    id: 'rejuvenation',
    title: 'Standard Rejuvenation',
    description: 'A comprehensive treatment to reverse the signs of aging and restore vitality.',
    details: 'Utilizes our core FBP technology for cellular regeneration.'
  },
  {
    id: 'menopause-reversal',
    title: 'Menopause Reversal Protocol',
    description: 'A specialized protocol for women to reverse the effects of menopause.',
    details: 'This treatment balances hormones and restores youthful biological functions. For women only.'
  },
  {
    id: 'life-extension',
    title: 'Life Extension Protocol',
    description: 'Extend your lifespan and eliminate age-related illnesses.',
    details: 'A deep-level protocol that repairs telomeres and purges senescent cells.'
  },
  {
    id: 'premium-ascension',
    title: 'Premium Ascension',
    description: 'The ultimate evolution: never age, never die.',
    details: 'This protocol enhances your very essence, doubling your soul, love, and luck for an eternal, ascended existence.'
  }
];

const treatments = placeholderImages.map(image => {
    const data = treatmentsData.find(t => t.id === image.id);
    const fallbackTitle = image.description.replace(' Treatment', '').replace(' Protocol', '');
    return {
        ...image,
        title: data?.title || fallbackTitle,
        description: data?.description || '',
        details: data?.details || ''
    }
});


export function TreatmentsMenu() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Rejuvenation Protocols</CardTitle>
        <CardDescription>Select a treatment to view details. (4 of 40 protocols shown)</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {treatments.map((treatment) => (
            <TreatmentCard key={treatment.id} treatment={treatment} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
