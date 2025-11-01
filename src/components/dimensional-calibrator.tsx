'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';

export function DimensionalCalibrator() {
  const [rotation, setRotation] = useState(45);

  const isCalibrated = rotation >= 355 || rotation <= 5;

  return (
    <Card className="h-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Dimensional Calibration</CardTitle>
        <CardDescription>
          Rotate the plate to reach Pillar coordinates.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-6">
        <div className="relative flex items-center justify-center">
          <svg
            className="h-48 w-48 transition-transform duration-500"
            style={{ transform: `rotate(${rotation}deg)` }}
            viewBox="0 0 200 200"
          >
            <circle
              cx="100"
              cy="100"
              r="90"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              fill="hsla(var(--primary), 0.1)"
              strokeDasharray="4 8"
            />
             <circle
              cx="100"
              cy="100"
              r="60"
              stroke="hsl(var(--accent))"
              strokeWidth="2"
              fill="none"
            />
            <g className="origin-center animate-pulse">
                <circle cx="100" cy="100" r="8" fill="hsl(var(--primary))" />
            </g>
            <line
              x1="100"
              y1="10"
              x2="100"
              y2="30"
              stroke="hsl(var(--primary-foreground))"
              strokeWidth="4"
              strokeLinecap="round"
              className="[filter:drop-shadow(0_0_2px_hsl(var(--primary)))]"
            />
          </svg>
        </div>
        <div className="w-full max-w-sm space-y-4">
          <Slider
            defaultValue={[rotation]}
            max={360}
            step={1}
            onValueChange={(value) => setRotation(value[0])}
          />
          <div className="text-center text-sm text-muted-foreground">
            {isCalibrated ? (
              <Badge variant="default" className="bg-green-500/20 text-green-300 border-green-500/50">Voice Synthesis: Pillar Coordinates Reached.</Badge>
            ) : (
              <Badge variant="secondary">Voice Synthesis: Calibrating...</Badge>
            )}
            <p className='mt-2 font-mono'>Angle: {rotation}°</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
