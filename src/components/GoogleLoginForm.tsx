"use client";

import { useState } from 'react';
import { useGoogleAuth } from './GoogleAuthProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function GoogleLoginForm() {
  const { login, isLoading } = useGoogleAuth();
  const [isSigningIn, setIsSigningIn] = useState(false);

  const handleGoogleSignIn = async () => {
    setIsSigningIn(true);
    try {
      await login();
    } catch (error) {
      console.error('Sign in failed:', error);
    } finally {
      setIsSigningIn(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Digital Calendar</CardTitle>
          <CardDescription>
            Sign in with your Google account to access your calendar and sync with Google Calendar
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onClick={handleGoogleSignIn}
            disabled={isLoading || isSigningIn}
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            {isSigningIn ? 'Signing in...' : 'Sign in with Google'}
          </Button>
          <div className="mt-4 text-sm text-gray-600 text-center">
            <p>Features include:</p>
            <ul className="mt-2 space-y-1">
              <li>• Real Google Calendar synchronization</li>
              <li>• Multi-view calendar (Daily/Weekly/Monthly)</li>
              <li>• Event management with notifications</li>
              <li>• Electoral commission activities</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
