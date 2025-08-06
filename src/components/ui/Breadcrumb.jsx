import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Breadcrumb = () => {
  const location = useLocation();
  
  const getBreadcrumbItems = () => {
    const pathSegments = location.pathname?.split('/')?.filter(Boolean);
    
    const breadcrumbMap = {
      'dashboard': { label: 'Dashboard', path: '/dashboard' },
      'add-edit-expense': { label: 'Add Expense', path: '/add-edit-expense' },
      'expense-list': { label: 'Expenses', path: '/expense-list' },
      'analytics': { label: 'Analytics', path: '/analytics' }
    };

    const items = [{ label: 'Home', path: '/dashboard' }];
    
    pathSegments?.forEach((segment, index) => {
      if (breadcrumbMap?.[segment]) {
        const path = '/' + pathSegments?.slice(0, index + 1)?.join('/');
        items?.push({
          label: breadcrumbMap?.[segment]?.label,
          path: path
        });
      }
    });

    // Remove duplicate home/dashboard entries
    if (items?.length > 1 && items?.[0]?.path === items?.[1]?.path) {
      items?.shift();
    }

    return items;
  };

  const breadcrumbItems = getBreadcrumbItems();

  // Don't show breadcrumb on dashboard
  if (location.pathname === '/dashboard') {
    return null;
  }

  return (
    <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
      {breadcrumbItems?.map((item, index) => (
        <React.Fragment key={item?.path}>
          {index > 0 && (
            <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
          )}
          {index === breadcrumbItems?.length - 1 ? (
            <span className="text-foreground font-medium">{item?.label}</span>
          ) : (
            <Link
              to={item?.path}
              className="hover:text-foreground transition-colors duration-200"
            >
              {item?.label}
            </Link>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumb;