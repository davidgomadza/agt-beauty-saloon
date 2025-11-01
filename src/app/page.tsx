'use client';

import { useState } from 'react';
import { AgtVerifier } from '@/components/agt-verifier';
import { FbpInterface } from '@/components/fbp-interface';
import { DimensionalCalibrator } from '@/components/dimensional-calibrator';
import { TreatmentsMenu } from '@/components/treatments-menu';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  const [isVerified, setIsVerified] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        <header className="text-center mb-12">
          <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold text-primary tracking-widest">
            t G k8
          </h1>
          <p className="text-muted-foreground mt-2 text-lg sm:text-xl">
            The Future of Beauty
          </p>
        </header>

        <section id="verification" className="max-w-2xl mx-auto mb-12">
          <AgtVerifier onVerified={setIsVerified} />
        </section>

        {isVerified ? (
          <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
              <FbpInterface />
              <DimensionalCalibrator />
            </div>
            <div className="lg:col-span-3">
              <TreatmentsMenu />
            </div>
          </main>
        ) : (
          <Card className="max-w-2xl mx-auto text-center">
            <CardContent className="p-8">
              <p className="text-muted-foreground">
                Please verify your AGT balance to access the rejuvenation protocols.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
