import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'warning';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '', 
  ...props 
}) => {
  
  // Base styles: 3D effect with border-b-4, rounded-xl, bouncy click
  const baseStyles = "font-zcool tracking-wider font-bold rounded-3xl transition-all duration-150 transform active:translate-y-1 active:border-b-0 active:mt-1 flex items-center justify-center gap-2 shadow-sm border-b-4";
  
  const variants = {
    // Blue/Cloud
    primary: "bg-pop-blue border-blue-600 text-white hover:bg-blue-400",
    // Purple/Dream
    secondary: "bg-candy-purple border-purple-400 text-purple-700 hover:bg-purple-200",
    // Pink/Rose
    danger: "bg-candy-pink border-red-400 text-white hover:bg-red-300",
    // Green/Mint
    success: "bg-candy-mint border-green-400 text-green-800 hover:bg-green-200",
    // Orange/Sun
    warning: "bg-candy-orange border-orange-400 text-white hover:bg-orange-300"
  };

  const sizes = {
    sm: "px-4 py-2 text-lg",
    md: "px-6 py-3 text-xl",
    lg: "px-8 py-4 text-2xl",
  };

  const width = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${width} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;