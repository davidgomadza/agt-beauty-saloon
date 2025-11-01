'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getWalletSummary } from '@/app/actions';
import { CheckCircle, Loader2, Info, XCircle } from 'lucide-react';

const FormSchema = z.object({
  walletAddress: z.string().min(1, 'Wallet address is required.'),
  agtBalance: z.coerce
    .number({ invalid_type_error: 'Balance must be a number.' })
    .min(0, 'Balance must be non-negative.'),
});

type FormValues = z.infer<typeof FormSchema>;

interface AgtVerifierProps {
  onVerified: (status: boolean) => void;
}

export function AgtVerifier({ onVerified }: AgtVerifierProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const [isSufficient, setIsSufficient] = useState<boolean | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      walletAddress: '',
      agtBalance: 0,
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setSummary('');
    setIsSufficient(null);
    onVerified(false);

    const result = await getWalletSummary(data);
    
    setSummary(result.summary);
    setIsSufficient(result.isSufficient);
    onVerified(result.isSufficient);
    setIsLoading(false);
  };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-headline text-primary">AGT Verification</CardTitle>
        <CardDescription>
          Verify you hold at least 8,000 AGT to access The Future of Beauty Plate.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="walletAddress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Digital Wallet Address</FormLabel>
                  <FormControl>
                    <Input placeholder="0x..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="agtBalance"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>AGT Balance</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="8000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex flex-col items-stretch gap-4">
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                'Verify Balance'
              )}
            </Button>
            {summary && (
              <Alert variant={isSufficient ? 'default' : 'destructive'}>
                {isSufficient ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                <AlertTitle>
                  {isSufficient ? 'Verification Successful' : 'Verification Failed'}
                </AlertTitle>
                <AlertDescription>{summary}</AlertDescription>
              </Alert>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
