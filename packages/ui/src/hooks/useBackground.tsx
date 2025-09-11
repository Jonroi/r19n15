import { useMemo } from 'react';
//interface is used to define the props for the useBackground hook
interface UseBackgroundProps {
  image?: string;
  color?: string;
  position?: 'center' | 'top' | 'bottom' | 'left' | 'right';
  size?: 'cover' | 'contain' | 'auto';
  repeat?: 'no-repeat' | 'repeat' | 'repeat-x' | 'repeat-y';
}
// Hook to get the background color based on the theme
export const useBackground = ({
  image,
  color,
  position,
  size,
  repeat,
}: UseBackgroundProps) => {
  // This is a hook to get the background color based on the theme
  const background = useMemo(() => {
    return {
      backgroundImage: image ? `url(${image})` : undefined,
      backgroundColor: color,
      backgroundPosition: position,
      backgroundSize: size,
      backgroundRepeat: repeat,
    };
  }, [image, color, position, size, repeat]);
  return background;
};
