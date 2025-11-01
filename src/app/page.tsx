'use client';

import { useState } from 'react';
import { AgtVerifier } from '@/components/agt-verifier';
import { BeautyGate } from '@/components/beauty-gate';

export default function Home() {
  const [isVerified, setIsVerified] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        <header className="text-center mb-12">
          <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold text-primary tracking-widest">
            AGT
          </h1>
          <p className="text-muted-foreground mt-2 text-lg sm:text-xl">
            The Future of Beauty
          </p>
        </header>

        <section id="verification" className="max-w-2xl mx-auto mb-12">
          <AgtVerifier onVerified={setIsVerified} />
        </section>

        {isVerified && (
          <main>
            <BeautyGate />
          </main>
        )}
      </div>
    </div>
  );
}
