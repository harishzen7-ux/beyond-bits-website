interface DepthCarouselItem {
  id: string;
  image?: string;
  alt: string;
  name: string;
  role: string;
  meta: string;
}

interface DepthCarouselProps {
  items: DepthCarouselItem[];
  label?: string;
  initialIndex?: number;
  autoplay?: boolean;
  autoplayDelay?: number;
  loop?: boolean;
  className?: string;
  onComplete?: () => void;
  onPreviousAtStart?: () => void;
}

declare const DepthCarousel: (props: DepthCarouselProps) => JSX.Element | null;

export default DepthCarousel;
