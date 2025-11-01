import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Mic, Send } from 'lucide-react';

export function FbpInterface() {
  return (
    <Card className="h-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">FBP Machine Interface</CardTitle>
        <CardDescription>
          Input commands for the rejuvenation protocol.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex w-full items-center space-x-2">
          <Input type="text" placeholder="Enter command..." />
          <Button variant="outline" size="icon" aria-label="Voice Command">
            <Mic className="h-4 w-4" />
          </Button>
          <Button type="submit" size="icon" aria-label="Send Command">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
