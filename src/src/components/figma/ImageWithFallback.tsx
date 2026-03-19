export function ImageWithFallback({ 
  src, 
  alt, 
  className = '',
  ...props 
}: React.ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <img 
      src={src || 'https://via.placeholder.com/400x300?text=Image'} 
      alt={alt || 'Image'} 
      className={className}
      {...props}
    />
  );
}
