import React from 'react';
import { motion } from 'framer-motion';
import { typography, spacing, colors, sizes, commonStyles } from '../../styles/design-system';
import { BigButtonProps } from './BigButton.types';

export const BigButton: React.FC<BigButtonProps> = ({ 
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

  // Get styles based on variant - Vibrant kid-friendly colors
  const variantStyles = {
    primary: 'bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white shadow-lg',
    secondary: 'bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-500 hover:to-teal-500 text-white shadow-lg',
    outline: 'bg-white/90 border-4 border-white text-gray-800 hover:bg-white hover:scale-105 shadow-lg',
    ghost: 'bg-white/80 text-gray-800 hover:bg-white/90 hover:scale-105',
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