// SyncSphere Design System - Single Theme
export const theme = {
  colors: {
    // Primary pastel colors
    primary: {
      peach: '#F7C9B6',
      rose: '#F19BB4',
      roseDark: '#EA7B9B',
      lavender: '#B7A4EF',
      lavenderLight: '#D4C7F7',
      sky: '#8FCFE1',
    },
    
    // Accent colors
    accent: {
      butter: '#F8E4A3',
      mint: '#BDE6D7',
      plum: '#8E7BC4',
    },
    
    // Neutrals
    gray: {
      50: '#FFFCFA',
      100: '#FFF6F4',
      200: '#F8E8EC',
      300: '#E6DCE8',
      400: '#B6AFC0',
      500: '#8C8599',
      600: '#6C6477',
      700: '#514A5E',
      800: '#3B3850',
      900: '#2E3148',
    },
    
    // Semantic colors
    success: '#78C2A4',
    error: '#E8899D',
    warning: '#F2C978',
    info: '#7CBACD',
  },
  
  gradients: {
    primary: 'from-rose-300 via-sky-200 to-violet-200',
    primaryHover: 'from-rose-400 via-sky-300 to-violet-300',
    background: 'from-amber-50 via-sky-50 to-violet-50',
    card: 'from-rose-100/70 to-sky-100/70',
    text: 'from-rose-500 to-violet-400',
  },
  
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
    glow: '0 0 24px rgba(241, 155, 180, 0.28)',
  },
  
  animations: {
    duration: {
      fast: '200ms',
      normal: '300ms',
      slow: '500ms',
    },
    easing: {
      default: 'ease-in-out',
      spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    },
  },
};

export default theme;

