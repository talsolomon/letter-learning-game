import React from 'react';
import { motion } from 'framer-motion';
import { typography, spacing, colors, sizes, commonStyles } from '../styles/design-system';

interface BigButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  icon?: string;
  className?: string;
  disabled?: boolean;
  size?: 'small' | 'medium' | 'large';
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
}

const BigButton: React.FC<BigButtonProps> = ({ 
  children, 
  onClick, 
  icon, 
  className = '', 
  disabled = false,
  size = 'medium',
  variant = 'primary'
}) => {
  // Get styles based on size - Modern, clean sizing
  const sizeStyles = {
    small: `${typography.buttonSmall} px-4 py-2 h-9`,
    medium: `${typography.buttonMedium} px-6 py-3 h-11`,
    large: `${typography.buttonLarge} px-8 py-4 h-14`,
  }[size];

  // Get styles based on variant - Airbnb-inspired colors
  const variantStyles = {
    primary: 'bg-[#FF385C] hover:bg-[#E61E4D] text-white',
    secondary: 'bg-[#00A699] hover:bg-[#008489] text-white',
    outline: 'bg-transparent border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50',
    ghost: 'bg-transparent text-gray-700 hover:bg-gray-100',
  }[variant];

  // Icon size based on button size
  const iconSize = {
    small: 'w-4 h-4',
    medium: 'w-5 h-5',
    large: 'w-6 h-6',
  }[size];

  return (
    <motion.button
      onClick={disabled ? undefined : onClick}
      className={`
        flex items-center justify-center gap-2
        ${sizeStyles}
        ${variantStyles}
        ${commonStyles.rounded.medium}
        ${commonStyles.shadow.small}
        ${commonStyles.transition.default}
        font-semibold
        ${disabled ? 'cursor-not-allowed opacity-50 hover:opacity-50' : 'cursor-pointer hover:shadow-md'}
        ${className}
      `}
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      disabled={disabled}
    >
      {icon && (
        <span className={iconSize} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="whitespace-nowrap">
        {children}
      </span>
    </motion.button>
  );
};

export default BigButton; 