import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center space-y-6">
      {/* Logo */}
      <div className="flex justify-center">
        <Link to="/dashboard" className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg">
            <Icon name="Wallet" size={28} color="white" />
          </div>
          <span className="text-2xl font-bold text-foreground">ExpenseTracker</span>
        </Link>
      </div>

      {/* Welcome Message */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Welcome back</h1>
        <p className="text-muted-foreground">
          Sign in to your account to continue managing your expenses
        </p>
      </div>
    </div>
  );
};

export default LoginHeader;