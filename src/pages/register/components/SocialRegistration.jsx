import React, { useState } from 'react';
import Button from '../../../components/ui/Button';


const SocialRegistration = () => {
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isFacebookLoading, setIsFacebookLoading] = useState(false);
  const [isAppleLoading, setIsAppleLoading] = useState(false);

  const handleGoogleSignup = async () => {
    setIsGoogleLoading(true);
    try {
      // Simulate Google OAuth
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Google signup initiated');
      // In real app, this would redirect to Google OAuth
    } catch (error) {
      console.error('Google signup failed:', error);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleFacebookSignup = async () => {
    setIsFacebookLoading(true);
    try {
      // Simulate Facebook OAuth
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Facebook signup initiated');
      // In real app, this would redirect to Facebook OAuth
    } catch (error) {
      console.error('Facebook signup failed:', error);
    } finally {
      setIsFacebookLoading(false);
    }
  };

  const handleAppleSignup = async () => {
    setIsAppleLoading(true);
    try {
      // Simulate Apple OAuth
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Apple signup initiated');
      // In real app, this would redirect to Apple OAuth
    } catch (error) {
      console.error('Apple signup failed:', error);
    } finally {
      setIsAppleLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto mt-6">
      {/* Divider */}
      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-background text-muted-foreground">Or continue with</span>
        </div>
      </div>

      {/* Social Login Buttons */}
      <div className="space-y-3">
        {/* Google */}
        <Button
          variant="outline"
          size="lg"
          fullWidth
          onClick={handleGoogleSignup}
          loading={isGoogleLoading}
          className="justify-center"
        >
          <div className="flex items-center justify-center space-x-3">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>Continue with Google</span>
          </div>
        </Button>

        {/* Facebook */}
        <Button
          variant="outline"
          size="lg"
          fullWidth
          onClick={handleFacebookSignup}
          loading={isFacebookLoading}
          className="justify-center"
        >
          <div className="flex items-center justify-center space-x-3">
            <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            <span>Continue with Facebook</span>
          </div>
        </Button>

        {/* Apple */}
        <Button
          variant="outline"
          size="lg"
          fullWidth
          onClick={handleAppleSignup}
          loading={isAppleLoading}
          className="justify-center"
        >
          <div className="flex items-center justify-center space-x-3">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.017 0C8.396 0 8.025.044 6.79.207 5.557.37 4.697.64 3.953.958c-.744.318-1.375.744-2.003 1.372C1.322 2.958.896 3.589.578 4.333.26 5.077-.01 5.937-.01 7.17c0 1.234.044 1.605.207 2.84.163 1.233.433 2.093.751 2.837.318.744.744 1.375 1.372 2.003.628.628 1.259 1.054 2.003 1.372.744.318 1.604.588 2.837.751 1.235.163 1.606.207 2.84.207s1.605-.044 2.84-.207c1.233-.163 2.093-.433 2.837-.751.744-.318 1.375-.744 2.003-1.372.628-.628 1.054-1.259 1.372-2.003.318-.744.588-1.604.751-2.837.163-1.235.207-1.606.207-2.84s-.044-1.605-.207-2.84c-.163-1.233-.433-2.093-.751-2.837-.318-.744-.744-1.375-1.372-2.003C20.042 1.322 19.411.896 18.667.578 17.923.26 17.063-.01 15.83-.01 14.596-.01 14.225.044 12.99.207 11.757.37 10.897.64 10.153.958c-.744.318-1.375.744-2.003 1.372C7.522 2.958 7.096 3.589 6.778 4.333 6.46 5.077 6.19 5.937 6.027 7.17 5.864 8.405 5.82 8.776 5.82 10.01s.044 1.605.207 2.84c.163 1.233.433 2.093.751 2.837.318.744.744 1.375 1.372 2.003.628.628 1.259 1.054 2.003 1.372.744.318 1.604.588 2.837.751 1.235.163 1.606.207 2.84.207s1.605-.044 2.84-.207c1.233-.163 2.093-.433 2.837-.751.744-.318 1.375-.744 2.003-1.372.628-.628 1.054-1.259 1.372-2.003.318-.744.588-1.604.751-2.837.163-1.235.207-1.606.207-2.84s-.044-1.605-.207-2.84c-.163-1.233-.433-2.093-.751-2.837-.318-.744-.744-1.375-1.372-2.003C16.958 1.322 16.327.896 15.583.578 14.839.26 13.979-.01 12.746-.01 11.512-.01 11.141.044 9.906.207 8.673.37 7.813.64 7.069.958c-.744.318-1.375.744-2.003 1.372C4.438 2.958 4.012 3.589 3.694 4.333 3.376 5.077 3.106 5.937 2.943 7.17 2.78 8.405 2.736 8.776 2.736 10.01s.044 1.605.207 2.84c.163 1.233.433 2.093.751 2.837.318.744.744 1.375 1.372 2.003.628.628 1.259 1.054 2.003 1.372.744.318 1.604.588 2.837.751 1.235.163 1.606.207 2.84.207z" />
            </svg>
            <span>Continue with Apple</span>
          </div>
        </Button>
      </div>

      {/* Privacy Notice */}
      <div className="mt-4 text-center">
        <p className="text-xs text-muted-foreground">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default SocialRegistration;