export function Logo({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/marun-logo.svg"
      alt="مارون دارو"
      className={`h-7 w-auto ${className}`}
    />
  );
}
