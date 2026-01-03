// Font Sizes - Modern, clean typography
export const typography = {
  // Headers - Airbnb-inspired sizing
  h1: 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold', // Main page titles
  h2: 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold', // Section headers
  h3: 'text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold', // Sub-section headers
  h4: 'text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium', // Card headers
  
  // Body text - Clean, readable
  body1: 'text-base sm:text-lg md:text-xl font-normal', // Large body text
  body2: 'text-sm sm:text-base md:text-lg font-normal', // Regular body text
  body3: 'text-xs sm:text-sm md:text-base font-normal', // Small body text
  
  // Button text
  buttonLarge: 'text-base sm:text-lg font-semibold',
  buttonMedium: 'text-sm sm:text-base font-semibold',
  buttonSmall: 'text-xs sm:text-sm font-medium',
} as const;

// Spacing
export const spacing = {
  // Padding
  buttonPadding: {
    large: 'px-4 py-2 sm:px-5 sm:py-3',
    medium: 'px-3 py-2 sm:px-4 sm:py-2',
    small: 'px-2 py-1 sm:px-3 sm:py-2',
  },
  
  // Margins
  section: {
    marginTop: 'mt-8 sm:mt-12 md:mt-16 lg:mt-20',
    marginBottom: 'mb-8 sm:mb-12 md:mb-16 lg:mb-20',
  },
  
  // Gaps
  gap: {
    small: 'gap-2 sm:gap-3 md:gap-4',
    medium: 'gap-4 sm:gap-6 md:gap-8',
    large: 'gap-6 sm:gap-8 md:gap-12',
  },
} as const;

// Colors - Vibrant, kid-friendly palette
export const colors = {
  // Brand Colors - Bright, playful colors
  primary: {
    light: 'bg-[#FF6B9D]',
    default: 'bg-[#FF6B9D]',
    dark: 'bg-[#FF4D7A]',
    hover: 'hover:bg-[#FF4D7A]',
  },
  secondary: {
    light: 'bg-[#4ECDC4]',
    default: 'bg-[#4ECDC4]',
    dark: 'bg-[#3AB5AD]',
    hover: 'hover:bg-[#3AB5AD]',
  },
  accent: {
    light: 'bg-[#FFE66D]',
    default: 'bg-[#FFE66D]',
    dark: 'bg-[#FFD93D]',
  },
  purple: {
    light: 'bg-[#A78BFA]',
    default: 'bg-[#A78BFA]',
    dark: 'bg-[#8B5CF6]',
  },
  orange: {
    light: 'bg-[#FB923C]',
    default: 'bg-[#FB923C]',
    dark: 'bg-[#F97316]',
  },
  
  // Text Colors - High contrast for kids
  text: {
    primary: 'text-white',
    secondary: 'text-white/90',
    tertiary: 'text-white/70',
    accent: 'text-[#FFE66D]',
    white: 'text-white',
    dark: 'text-gray-800',
  },
  
  // Background Colors
  background: {
    default: 'bg-white',
    light: 'bg-white/95',
    glass: 'bg-white/90 backdrop-blur-xl',
    glassStrong: 'bg-white/95 backdrop-blur-2xl',
    overlay: 'bg-black/60 backdrop-blur-sm',
  },
} as const;

// Component Sizes
export const sizes = {
  // Button sizes
  button: {
    small: 'h-6 sm:h-7 md:h-8',
    medium: 'h-8 sm:h-9 md:h-10',
    large: 'h-10 sm:h-11 md:h-12',
  },
  
  // Card sizes
  card: {
    small: 'w-64 sm:w-72 md:w-80',
    medium: 'w-72 sm:w-80 md:w-96',
    large: 'w-80 sm:w-96 md:w-[28rem]',
  },
  
  // Icon sizes
  icon: {
    small: 'w-6 h-6 sm:w-8 sm:h-8',
    medium: 'w-8 h-8 sm:w-10 sm:h-10',
    large: 'w-10 h-10 sm:w-12 sm:h-12',
  },
} as const;

// Common styles - Modern, clean
export const commonStyles = {
  // Shadows - Subtle, modern
  shadow: {
    small: 'shadow-sm',
    medium: 'shadow-md',
    large: 'shadow-lg',
    xl: 'shadow-xl',
    glass: 'shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]',
  },
  
  // Rounded corners - Modern, not too rounded
  rounded: {
    small: 'rounded-lg',
    medium: 'rounded-xl',
    large: 'rounded-2xl',
    full: 'rounded-full',
  },
  
  // Transitions - Smooth, fast
  transition: {
    default: 'transition-all duration-200 ease-in-out',
    fast: 'transition-all duration-150 ease-in-out',
    slow: 'transition-all duration-300 ease-in-out',
  },
  
  // Animations - Subtle
  animation: {
    hover: 'hover:scale-[1.02]',
    tap: 'active:scale-[0.98]',
    float: 'animate-float',
  },
  
  // Glassmorphism
  glass: 'glass',
  glassStrong: 'glass-strong',
} as const; 