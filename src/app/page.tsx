"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Digital Calendar
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Comprehensive Electoral Commission Calendar Management
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="secondary">Multi-view Calendar</Badge>
            <Badge variant="secondary">Event Management</Badge>
            <Badge variant="secondary">Google Integration</Badge>
            <Badge variant="secondary">Notifications</Badge>
            <Badge variant="secondary">Responsive Design</Badge>
          </div>
        </div>

        {/* Google Integration Card */}
        <div className="flex justify-center mb-8">
          <Card className="w-full max-w-md border-2 border-blue-200 hover:border-blue-300 transition-colors">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  G
                </div>
                Google Calendar Integration
              </CardTitle>
              <CardDescription>
                Sign in with your Google account to access your calendar and sync with Google Calendar
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="font-medium">Features:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Real Google Calendar synchronization</li>
                  <li>• Secure Google OAuth authentication</li>
                  <li>• Cross-device calendar access</li>
                  <li>• Multi-view calendar (Daily/Weekly/Monthly)</li>
                  <li>• Event management with notifications</li>
                  <li>• Electoral commission activities</li>
                </ul>
              </div>
              
              <Alert>
                <AlertDescription className="text-sm">
                  <strong>Setup Complete:</strong> Google OAuth is configured and ready to use.
                </AlertDescription>
              </Alert>
              
              <Link href="/calendar">
                <Button className="w-full bg-blue-500 hover:bg-blue-600">
                  Sign in with Google
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Feature Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Complete Feature Set</CardTitle>
            <CardDescription>
              Professional calendar management with Google integration
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-medium mb-2">Calendar Views</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Daily view with hourly slots</li>
                  <li>• Weekly view with events</li>
                  <li>• Monthly overview</li>
                  <li>• Color-coded entries</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Event Management</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Create, edit, delete activities</li>
                  <li>• Priority tagging system</li>
                  <li>• Electoral commission categories</li>
                  <li>• Detailed descriptions</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Advanced Features</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Customizable notifications</li>
                  <li>• Real-time search & filter</li>
                  <li>• Responsive mobile design</li>
                  <li>• Google Calendar sync</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>
            Built with Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui components
          </p>
        </div>
      </div>
    </div>
  );
}
