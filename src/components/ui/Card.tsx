import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padded?: boolean;
  bordered?: boolean;
  hoverable?: boolean;
}

export function Card({ 
  children, 
  className = '', 
  padded = true, 
  bordered = false,
  hoverable = false,
}: CardProps) {
  const baseClasses = 'bg-white rounded-lg overflow-hidden';
  const paddingClass = padded ? 'p-4' : '';
  const borderClass = bordered ? 'border border-gray-200' : 'shadow-sm';
  const hoverClass = hoverable ? 'transition-all duration-200 hover:shadow-md' : '';
  
  return (
    <div className={`${baseClasses} ${paddingClass} ${borderClass} ${hoverClass} ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mb-4 ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <h3 className={`text-lg font-medium text-gray-900 ${className}`}>{children}</h3>;
}

export function CardDescription({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-sm text-gray-500 ${className}`}>{children}</p>;
}

export function CardContent({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

export function CardFooter({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mt-4 ${className}`}>{children}</div>;
}