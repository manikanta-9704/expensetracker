import React from 'react';
import { Helmet } from 'react-helmet';
import RegistrationForm from './components/RegistrationForm';
import SocialRegistration from './components/SocialRegistration';

const Register = () => {
  return (
    <>
      <Helmet>
        <title>Create Account - ExpenseTracker</title>
        <meta name="description" content="Create your ExpenseTracker account to start managing expenses across multiple currencies with powerful analytics and insights." />
        <meta name="keywords" content="expense tracker, register, signup, multi-currency, financial management" />
      </Helmet>

      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Main Registration Form */}
          <RegistrationForm />
          
          {/* Social Registration Options */}
          <SocialRegistration />
        </div>
      </div>
    </>
  );
};

export default Register;